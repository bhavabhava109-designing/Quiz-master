const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const SALT_ROUNDS = 12;

/**
 * POST /api/auth/register
 */
async function register(req, res, next) {
  try {
    const { username, email, password, avatar_json } = req.body;

    // ── Validation ──────────────────────────────────────────
    if (!username || !email || !password) {
      return res.status(400).json({ error: 'username, email, and password are required.' });
    }
    if (username.length < 2 || username.length > 100) {
      return res.status(400).json({ error: 'Username must be 2–100 characters.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Invalid email address.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters.' });
    }

    // ── Check for existing user ─────────────────────────────
    const existing = await User.findByEmail(email);
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    // ── Create user ─────────────────────────────────────────
    const password_hash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await User.create({ username, email, password_hash, avatar_json });

    // ── Issue token ─────────────────────────────────────────
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.status(201).json({
      message: 'Registration successful.',
      token,
      user: { id: user.id, username: user.username, email: user.email },
    });
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/auth/login
 */
async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    // ── Validation ──────────────────────────────────────────
    if (!email || !password) {
      return res.status(400).json({ error: 'email and password are required.' });
    }

    // ── Find user ───────────────────────────────────────────
    const user = await User.findByEmail(email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    // ── Verify password ─────────────────────────────────────
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    // ── Issue token ─────────────────────────────────────────
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.json({
      message: 'Login successful.',
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        avatar_json: user.avatar_json,
        xp_total: user.xp_total,
        best_streak: user.best_streak,
        quizzes_done: user.quizzes_done,
      },
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { register, login };
