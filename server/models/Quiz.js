const mongoose = require('mongoose');

/* ══════════════════════════════════════════════════════
   Question Sub-document Schema
   ══════════════════════════════════════════════════════ */
const questionSchema = new mongoose.Schema({
  question_text: { type: String, required: true, trim: true },
  options:       { type: [String], required: true, validate: v => v.length >= 2 },
  answer_index:  { type: Number, required: true, min: 0 },
  explanation:   { type: String, default: null },
  difficulty:    { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
  tags:          { type: [String], default: [] },
}, { _id: true });

/* ══════════════════════════════════════════════════════
   Quiz Schema (MongoDB)
   ══════════════════════════════════════════════════════ */
const quizSchema = new mongoose.Schema({
  title:             { type: String, required: true, trim: true, maxlength: 255 },
  description:       { type: String, default: '', trim: true },
  category:          { type: String, required: true, trim: true, index: true },
  difficulty:        { type: String, enum: ['easy', 'medium', 'hard', 'mixed'], default: 'medium' },
  time_per_question: { type: Number, default: 30, min: 5, max: 300 },
  icon:              { type: String, default: '📝' },
  creator_id:        { type: String, default: null },  // MySQL user.id as string
  is_default:        { type: Boolean, default: false },
  questions:         { type: [questionSchema], default: [], validate: v => v.length > 0 },
  play_count:        { type: Number, default: 0 },
  avg_score:         { type: Number, default: 0 },
  tags:              { type: [String], default: [] },
  is_published:      { type: Boolean, default: true },
}, {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
});

// Virtual for question count
quizSchema.virtual('question_count').get(function () {
  return this.questions?.length || 0;
});

// Text index for search
quizSchema.index({ title: 'text', description: 'text', tags: 'text' });

module.exports = mongoose.model('Quiz', quizSchema);
