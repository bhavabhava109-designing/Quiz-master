const Score = require('../models/Score');
const Quiz = require('../models/Quiz');
const Analytics = require('../models/Analytics');
const mongoose = require('mongoose');

/**
 * POST /api/scores  (auth required)
 * Submit a score — score goes to MySQL, analytics go to MongoDB
 */
async function submitScore(req, res, next) {
  try {
    const { quiz_id, score, total_questions, correct_answers, accuracy, best_streak, time_taken, question_results } = req.body;

    // ── Validation ──────────────────────────────────────
    if (!quiz_id || score === undefined) {
      return res.status(400).json({ error: 'quiz_id and score are required.' });
    }
    if (typeof score !== 'number' || score < 0) {
      return res.status(400).json({ error: 'score must be a non-negative number.' });
    }

    // Save score to MySQL
    const entry = await Score.create({
      user_id: req.user.id,
      quiz_id: String(quiz_id),
      score,
      total_questions: total_questions || 0,
      correct_answers: correct_answers || 0,
      accuracy: accuracy || 0,
      best_streak: best_streak || 0,
      time_taken: time_taken || 0,
    });

    // Record analytics to MongoDB (non-blocking, non-critical)
    if (mongoose.connection.readyState === 1 && mongoose.Types.ObjectId.isValid(quiz_id)) {
      Analytics.recordPlay(quiz_id, {
        score,
        accuracy: accuracy || 0,
        timeTaken: time_taken || 0,
        questionResults: question_results || [],
      }).catch(err => console.warn('Analytics record failed:', err.message));
    }

    res.status(201).json({ message: 'Score submitted.', score: entry });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/scores  (auth required)
 * Get the current user's score history, enriched with quiz metadata from MongoDB
 */
async function getMyScores(req, res, next) {
  try {
    const { quiz_id, limit, offset } = req.query;
    const scores = await Score.findByUser(req.user.id, {
      quiz_id: quiz_id || undefined,
      limit: Math.min(parseInt(limit, 10) || 50, 100),
      offset: parseInt(offset, 10) || 0,
    });

    // Enrich with quiz metadata from MongoDB
    if (mongoose.connection.readyState === 1 && scores.length > 0) {
      const quizIds = [...new Set(scores.map(s => s.quiz_id).filter(id => mongoose.Types.ObjectId.isValid(id)))];
      if (quizIds.length > 0) {
        const quizzes = await Quiz.find({ _id: { $in: quizIds } }).select('title category icon difficulty').lean();
        const quizMap = {};
        for (const q of quizzes) quizMap[q._id.toString()] = q;
        for (const s of scores) {
          const meta = quizMap[s.quiz_id];
          if (meta) {
            s.quiz_title = meta.title;
            s.quiz_category = meta.category;
            s.quiz_icon = meta.icon;
          }
        }
      }
    }

    res.json({ count: scores.length, scores });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/scores/stats  (auth required)
 * Get summary stats for the current user
 */
async function getMyStats(req, res, next) {
  try {
    const stats = await Score.getUserStats(req.user.id);
    res.json({ stats });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/leaderboard
 */
async function getLeaderboard(req, res, next) {
  try {
    const { quiz_id, limit } = req.query;
    const leaderboard = await Score.leaderboard({
      quiz_id: quiz_id || undefined,
      limit: Math.min(parseInt(limit, 10) || 20, 100),
    });
    res.json({ leaderboard });
  } catch (err) {
    next(err);
  }
}

module.exports = { submitScore, getMyScores, getMyStats, getLeaderboard };
