const mongoose = require('mongoose');

/* ══════════════════════════════════════════════════════
   Question Stat Sub-document
   ══════════════════════════════════════════════════════ */
const questionStatSchema = new mongoose.Schema({
  question_id:    { type: mongoose.Schema.Types.ObjectId, required: true },
  question_text:  { type: String, default: '' },
  times_shown:    { type: Number, default: 0 },
  times_correct:  { type: Number, default: 0 },
  times_wrong:    { type: Number, default: 0 },
  times_skipped:  { type: Number, default: 0 },
  avg_time_ms:    { type: Number, default: 0 },
}, { _id: false });

/* ══════════════════════════════════════════════════════
   Analytics Schema (MongoDB)
   Aggregated analytics data per quiz
   ══════════════════════════════════════════════════════ */
const analyticsSchema = new mongoose.Schema({
  quiz_id:          { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz', required: true, index: true },
  total_plays:      { type: Number, default: 0 },
  unique_players:   { type: Number, default: 0 },
  average_score:    { type: Number, default: 0 },
  highest_score:    { type: Number, default: 0 },
  average_accuracy: { type: Number, default: 0 },
  average_time:     { type: Number, default: 0 },
  completion_rate:  { type: Number, default: 0 },
  question_stats:   { type: [questionStatSchema], default: [] },
  score_distribution: {
    type: Map,
    of: Number,
    default: () => new Map([['0-20', 0], ['21-40', 0], ['41-60', 0], ['61-80', 0], ['81-100', 0]]),
  },
  daily_plays: [{
    date:  { type: Date },
    count: { type: Number, default: 0 },
  }],
}, {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
});

/* ──────── Static: Record a completed play ──────── */
analyticsSchema.statics.recordPlay = async function (quizId, { score, accuracy, timeTaken, questionResults }) {
  let analytics = await this.findOne({ quiz_id: quizId });

  if (!analytics) {
    analytics = new this({ quiz_id: quizId });
  }

  // Update aggregate stats
  const n = analytics.total_plays;
  analytics.total_plays += 1;
  analytics.average_score = ((analytics.average_score * n) + score) / (n + 1);
  analytics.average_accuracy = ((analytics.average_accuracy * n) + (accuracy || 0)) / (n + 1);
  analytics.average_time = ((analytics.average_time * n) + (timeTaken || 0)) / (n + 1);
  if (score > analytics.highest_score) analytics.highest_score = score;

  // Score distribution bucket
  const pct = Math.min(100, Math.max(0, accuracy || 0));
  const bucket = pct <= 20 ? '0-20' : pct <= 40 ? '21-40' : pct <= 60 ? '41-60' : pct <= 80 ? '61-80' : '81-100';
  analytics.score_distribution.set(bucket, (analytics.score_distribution.get(bucket) || 0) + 1);

  // Daily plays
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const dayEntry = analytics.daily_plays.find(d => d.date?.getTime() === today.getTime());
  if (dayEntry) { dayEntry.count += 1; }
  else { analytics.daily_plays.push({ date: today, count: 1 }); }

  // Per-question stats
  if (questionResults && Array.isArray(questionResults)) {
    for (const qr of questionResults) {
      let qs = analytics.question_stats.find(s => s.question_id?.toString() === qr.question_id);
      if (!qs) {
        analytics.question_stats.push({
          question_id: qr.question_id,
          question_text: qr.question_text || '',
          times_shown: 0, times_correct: 0, times_wrong: 0, times_skipped: 0, avg_time_ms: 0,
        });
        qs = analytics.question_stats[analytics.question_stats.length - 1];
      }
      qs.times_shown += 1;
      if (qr.correct) qs.times_correct += 1;
      else if (qr.skipped) qs.times_skipped += 1;
      else qs.times_wrong += 1;
      if (qr.time_ms) {
        qs.avg_time_ms = ((qs.avg_time_ms * (qs.times_shown - 1)) + qr.time_ms) / qs.times_shown;
      }
    }
  }

  await analytics.save();
  return analytics;
};

module.exports = mongoose.model('Analytics', analyticsSchema);
