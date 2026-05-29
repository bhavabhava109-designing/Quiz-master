const Analytics = require('../models/Analytics');
const mongoose = require('mongoose');

/**
 * GET /api/analytics/:quizId
 * Get analytics for a specific quiz
 */
async function getQuizAnalytics(req, res, next) {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: 'MongoDB unavailable.' });
    }

    const { quizId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(quizId)) {
      return res.status(400).json({ error: 'Invalid quiz ID.' });
    }

    const analytics = await Analytics.findOne({ quiz_id: quizId }).lean();
    if (!analytics) {
      return res.json({ analytics: { quiz_id: quizId, total_plays: 0, average_score: 0, question_stats: [] } });
    }

    res.json({ analytics });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/analytics
 * Get global analytics summary (top quizzes, total plays, etc.)
 */
async function getGlobalAnalytics(req, res, next) {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: 'MongoDB unavailable.' });
    }

    const [summary] = await Analytics.aggregate([
      {
        $group: {
          _id: null,
          total_plays: { $sum: '$total_plays' },
          total_quizzes: { $sum: 1 },
          avg_score: { $avg: '$average_score' },
          avg_accuracy: { $avg: '$average_accuracy' },
        },
      },
    ]);

    const topQuizzes = await Analytics.find()
      .sort({ total_plays: -1 })
      .limit(10)
      .populate('quiz_id', 'title category icon')
      .lean();

    const hardestQuestions = await Analytics.aggregate([
      { $unwind: '$question_stats' },
      { $match: { 'question_stats.times_shown': { $gte: 5 } } },
      {
        $project: {
          question_text: '$question_stats.question_text',
          times_shown: '$question_stats.times_shown',
          times_correct: '$question_stats.times_correct',
          success_rate: {
            $multiply: [{ $divide: ['$question_stats.times_correct', '$question_stats.times_shown'] }, 100],
          },
        },
      },
      { $sort: { success_rate: 1 } },
      { $limit: 10 },
    ]);

    res.json({
      summary: summary || { total_plays: 0, total_quizzes: 0, avg_score: 0, avg_accuracy: 0 },
      topQuizzes,
      hardestQuestions,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { getQuizAnalytics, getGlobalAnalytics };
