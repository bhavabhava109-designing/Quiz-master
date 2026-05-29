const express = require('express');
const router = express.Router();
const { getAllCategories, createCategory, updateCategory, deleteCategory, syncCategories } = require('../controllers/categoryController');
const auth = require('../middleware/auth');

// GET /api/categories — list all active categories
router.get('/', getAllCategories);

// POST /api/categories — create a new category (auth required)
router.post('/', auth, createCategory);

// PUT /api/categories/:id — update a category (auth required)
router.put('/:id', auth, updateCategory);

// DELETE /api/categories/:id — delete a category (auth required)
router.delete('/:id', auth, deleteCategory);

// POST /api/categories/sync — sync categories from existing quizzes
router.post('/sync', auth, syncCategories);

module.exports = router;
