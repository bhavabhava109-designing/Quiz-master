const Quiz = require('../models/Quiz');
const Analytics = require('../models/Analytics');
const mongoose = require('mongoose');

/**
 * GET /api/quizzes
 * Fetch quizzes from MongoDB with optional filters
 */
async function getAllQuizzes(req, res, next) {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: 'MongoDB unavailable. Quizzes served from frontend.' });
    }

    const { category, difficulty, search, limit, offset } = req.query;
    const filter = { is_published: true };

    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;
    if (search) filter.$text = { $search: search };

    const pageLimit = Math.min(parseInt(limit, 10) || 50, 100);
    const skip = parseInt(offset, 10) || 0;

    const [quizzes, total] = await Promise.all([
      Quiz.find(filter)
        .select('-questions.answer_index -questions.explanation')
        .sort({ created_at: -1 })
        .limit(pageLimit)
        .skip(skip)
        .lean(),
      Quiz.countDocuments(filter),
    ]);

    res.json({ count: quizzes.length, total, quizzes });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/quizzes/:id
 * Fetch a single quiz with all questions from MongoDB
 */
async function getQuizById(req, res, next) {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: 'MongoDB unavailable.' });
    }

    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid quiz ID format.' });
    }

    const quiz = await Quiz.findById(id).lean();
    if (!quiz) {
      return res.status(404).json({ error: 'Quiz not found.' });
    }

    // Increment play count
    await Quiz.findByIdAndUpdate(id, { $inc: { play_count: 1 } });

    res.json({ quiz });
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/quizzes  (auth required)
 * Create a new quiz in MongoDB
 */
async function createQuiz(req, res, next) {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: 'MongoDB unavailable. Cannot create quiz.' });
    }

    const { title, description, category, difficulty, time_per_question, icon, is_default, questions, tags } = req.body;

    // ── Validation ──────────────────────────────────────
    if (!title || typeof title !== 'string' || title.trim().length === 0) {
      return res.status(400).json({ error: 'title is required.' });
    }
    if (!category || typeof category !== 'string') {
      return res.status(400).json({ error: 'category is required.' });
    }
    if (!questions || !Array.isArray(questions) || questions.length === 0) {
      return res.status(400).json({ error: 'questions must be a non-empty array.' });
    }

    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (!q.question_text || !q.options || !Array.isArray(q.options) || q.answer_index === undefined) {
        return res.status(400).json({
          error: `Question at index ${i} must have question_text, options (array), and answer_index.`,
        });
      }
      if (q.options.length < 2) {
        return res.status(400).json({ error: `Question at index ${i} must have at least 2 options.` });
      }
      if (q.answer_index < 0 || q.answer_index >= q.options.length) {
        return res.status(400).json({ error: `Question at index ${i} has an invalid answer_index.` });
      }
    }

    const quiz = await Quiz.create({
      title: title.trim(),
      description: description || '',
      category: category.trim(),
      difficulty: difficulty || 'medium',
      time_per_question: time_per_question || 30,
      icon: icon || '📝',
      creator_id: String(req.user.id),
      is_default: is_default || false,
      questions,
      tags: tags || [],
    });

    res.status(201).json({ message: 'Quiz created.', quiz });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    next(err);
  }
}

/**
 * PUT /api/quizzes/:id  (auth required)
 * Update a quiz in MongoDB
 */
async function updateQuiz(req, res, next) {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: 'MongoDB unavailable.' });
    }

    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid quiz ID format.' });
    }

    const existing = await Quiz.findById(id);
    if (!existing) {
      return res.status(404).json({ error: 'Quiz not found.' });
    }
    if (existing.creator_id !== String(req.user.id)) {
      return res.status(403).json({ error: 'You can only edit your own quizzes.' });
    }

    const allowed = ['title', 'description', 'category', 'difficulty', 'time_per_question', 'icon', 'questions', 'tags', 'is_published'];
    const updates = {};
    for (const key of allowed) {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    }

    const updated = await Quiz.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
    res.json({ message: 'Quiz updated.', quiz: updated });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    next(err);
  }
}

/**
 * DELETE /api/quizzes/:id  (auth required)
 */
async function deleteQuiz(req, res, next) {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: 'MongoDB unavailable.' });
    }

    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid quiz ID format.' });
    }

    const existing = await Quiz.findById(id);
    if (!existing) {
      return res.status(404).json({ error: 'Quiz not found.' });
    }
    if (existing.creator_id !== String(req.user.id)) {
      return res.status(403).json({ error: 'You can only delete your own quizzes.' });
    }

    await Quiz.findByIdAndDelete(id);
    // Also clean up analytics
    await Analytics.deleteOne({ quiz_id: id });

    res.json({ message: 'Quiz deleted.' });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/quizzes/categories
 * Get distinct categories from all published quizzes
 */
async function getCategories(req, res, next) {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: 'MongoDB unavailable.' });
    }

    const categories = await Quiz.aggregate([
      { $match: { is_published: true } },
      { $group: { _id: '$category', count: { $sum: 1 }, icon: { $first: '$icon' } } },
      { $sort: { count: -1 } },
    ]);

    res.json({ categories: categories.map(c => ({ name: c._id, count: c.count, icon: c.icon })) });
  } catch (err) {
    next(err);
  }
}

module.exports = { getAllQuizzes, getQuizById, createQuiz, updateQuiz, deleteQuiz, getCategories };
