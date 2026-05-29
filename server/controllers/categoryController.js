const Category = require('../models/Category');
const Quiz = require('../models/Quiz');
const mongoose = require('mongoose');

/**
 * GET /api/categories
 */
async function getAllCategories(req, res, next) {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: 'MongoDB unavailable.' });
    }

    const categories = await Category.find({ is_active: true })
      .sort({ sort_order: 1, name: 1 })
      .lean();

    res.json({ count: categories.length, categories });
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/categories  (auth required)
 */
async function createCategory(req, res, next) {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: 'MongoDB unavailable.' });
    }

    const { name, icon, description, color } = req.body;
    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return res.status(400).json({ error: 'name is required.' });
    }

    const existing = await Category.findOne({ name: name.trim() });
    if (existing) {
      return res.status(409).json({ error: 'Category already exists.' });
    }

    const category = await Category.create({
      name: name.trim(),
      icon: icon || '📂',
      description: description || '',
      color: color || '#ea580c',
    });

    res.status(201).json({ message: 'Category created.', category });
  } catch (err) {
    next(err);
  }
}

/**
 * PUT /api/categories/:id  (auth required)
 */
async function updateCategory(req, res, next) {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: 'MongoDB unavailable.' });
    }

    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid category ID.' });
    }

    const allowed = ['name', 'icon', 'description', 'color', 'is_active', 'sort_order'];
    const updates = {};
    for (const key of allowed) {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    }

    const updated = await Category.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ error: 'Category not found.' });

    res.json({ message: 'Category updated.', category: updated });
  } catch (err) {
    next(err);
  }
}

/**
 * DELETE /api/categories/:id  (auth required)
 */
async function deleteCategory(req, res, next) {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: 'MongoDB unavailable.' });
    }

    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid category ID.' });
    }

    const deleted = await Category.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ error: 'Category not found.' });

    res.json({ message: 'Category deleted.' });
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/categories/sync
 * Sync categories from existing quizzes (utility)
 */
async function syncCategories(req, res, next) {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: 'MongoDB unavailable.' });
    }

    const cats = await Quiz.aggregate([
      { $match: { is_published: true } },
      { $group: { _id: '$category', count: { $sum: 1 }, icon: { $first: '$icon' } } },
    ]);

    let created = 0;
    for (const c of cats) {
      const exists = await Category.findOne({ name: c._id });
      if (!exists) {
        await Category.create({ name: c._id, icon: c.icon || '📂', quiz_count: c.count });
        created++;
      } else {
        exists.quiz_count = c.count;
        await exists.save();
      }
    }

    res.json({ message: `Synced ${cats.length} categories. ${created} new.` });
  } catch (err) {
    next(err);
  }
}

module.exports = { getAllCategories, createCategory, updateCategory, deleteCategory, syncCategories };
