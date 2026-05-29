const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getAllQuizzes,
  getQuizById,
  createQuiz,
  updateQuiz,
  deleteQuiz,
  getCategories,
} = require('../controllers/quizController');

// Public
router.get('/', getAllQuizzes);
router.get('/categories', getCategories);  // Must be BEFORE /:id
router.get('/:id', getQuizById);

// Protected
router.post('/', auth, createQuiz);
router.put('/:id', auth, updateQuiz);
router.delete('/:id', auth, deleteQuiz);

module.exports = router;
