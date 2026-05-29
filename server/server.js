require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { initMySQL } = require('./config/db');
const { initMongoDB } = require('./config/mongodb');
const errorHandler = require('./middleware/errorHandler');

// Route imports
const authRoutes      = require('./routes/auth');
const quizRoutes      = require('./routes/quizzes');
const scoreRoutes     = require('./routes/scores');
const userRoutes      = require('./routes/users');
const categoryRoutes  = require('./routes/categories');
const analyticsRoutes = require('./routes/analytics');

// Leaderboard controller (convenience top-level endpoint)
const { getLeaderboard } = require('./controllers/scoreController');

const app = express();
const PORT = parseInt(process.env.PORT, 10) || 5000;

// ─── Global Middleware ──────────────────────────────────────────
app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

// Request logging (lightweight)
app.use((req, _res, next) => {
  if (process.env.NODE_ENV !== 'production') {
    console.log(`${new Date().toISOString()}  ${req.method} ${req.originalUrl}`);
  }
  next();
});

// ─── Health Check ───────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  const mongoose = require('mongoose');
  const { getPool } = require('./config/db');

  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    databases: {
      mysql: getPool() ? 'connected' : 'disconnected',
      mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    },
  });
});

// ─── API Routes ─────────────────────────────────────────────────
//  MySQL-backed: auth, scores, users
app.use('/api/auth',       authRoutes);
app.use('/api/scores',     scoreRoutes);
app.use('/api/users',      userRoutes);

//  MongoDB-backed: quizzes, categories, analytics
app.use('/api/quizzes',    quizRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/analytics',  analyticsRoutes);

// Convenience top-level leaderboard endpoint
app.get('/api/leaderboard', getLeaderboard);

// ─── 404 Handler ────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ error: 'Endpoint not found.' });
});

// ─── Error Handler (must be last) ──────────────────────────────
app.use(errorHandler);

// ─── Start Server ───────────────────────────────────────────────
async function start() {
  // Initialise databases (graceful — server starts even if they fail)
  console.log('\n🔌  Connecting databases...');
  await initMySQL();
  await initMongoDB();

  app.listen(PORT, () => {
    console.log(`\n🚀  QuizMaster API running on http://localhost:${PORT}`);
    console.log(`    Environment : ${process.env.NODE_ENV || 'development'}`);
    console.log(`    Health check: http://localhost:${PORT}/api/health`);
    console.log(`\n    ┌──────────────────────────────────────────────┐`);
    console.log(`    │  MySQL  → Users, Scores, Auth, Sessions      │`);
    console.log(`    │  MongoDB → Quizzes, Categories, Analytics    │`);
    console.log(`    └──────────────────────────────────────────────┘\n`);
  });
}

start().catch((err) => {
  console.error('Fatal error during startup:', err);
  process.exit(1);
});

module.exports = app; // For testing
