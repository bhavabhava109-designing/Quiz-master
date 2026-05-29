const express = require('express');
const router = express.Router();
const { getQuizAnalytics, getGlobalAnalytics } = require('../controllers/analyticsController');
const auth = require('../middleware/auth');

// GET /api/analytics — global analytics summary
router.get('/', getGlobalAnalytics);

// GET /api/analytics/:quizId — per-quiz analytics
router.get('/:quizId', getQuizAnalytics);

module.exports = router;
