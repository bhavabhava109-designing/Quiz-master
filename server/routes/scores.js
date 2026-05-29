const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { submitScore, getMyScores, getMyStats, getLeaderboard } = require('../controllers/scoreController');

// Protected – user scores
router.post('/', auth, submitScore);
router.get('/', auth, getMyScores);
router.get('/stats', auth, getMyStats);

// Public – leaderboard
router.get('/leaderboard', getLeaderboard);

module.exports = router;
