const { getPool } = require('../config/db');

const User = {
  /**
   * Create a new user.
   */
  async create({ username, email, password_hash, avatar_json }) {
    const pool = getPool();
    if (!pool) throw Object.assign(new Error('Database unavailable'), { statusCode: 503 });

    const [result] = await pool.execute(
      `INSERT INTO users (username, email, password_hash, avatar_json)
       VALUES (?, ?, ?, ?)`,
      [username, email, password_hash, avatar_json || null]
    );
    return { id: result.insertId, username, email };
  },

  /**
   * Find a user by email.
   */
  async findByEmail(email) {
    const pool = getPool();
    if (!pool) throw Object.assign(new Error('Database unavailable'), { statusCode: 503 });

    const [rows] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0] || null;
  },

  /**
   * Find a user by ID.
   */
  async findById(id) {
    const pool = getPool();
    if (!pool) throw Object.assign(new Error('Database unavailable'), { statusCode: 503 });

    const [rows] = await pool.execute(
      `SELECT id, username, email, avatar_json, xp_total, best_streak, quizzes_done, created_at
       FROM users WHERE id = ?`,
      [id]
    );
    return rows[0] || null;
  },

  /**
   * Update user profile fields.
   */
  async update(id, fields) {
    const pool = getPool();
    if (!pool) throw Object.assign(new Error('Database unavailable'), { statusCode: 503 });

    const allowed = ['username', 'avatar_json', 'xp_total', 'best_streak', 'quizzes_done'];
    const setClauses = [];
    const values = [];

    for (const key of allowed) {
      if (fields[key] !== undefined) {
        setClauses.push(`${key} = ?`);
        values.push(fields[key]);
      }
    }

    if (setClauses.length === 0) return null;

    values.push(id);
    await pool.execute(
      `UPDATE users SET ${setClauses.join(', ')} WHERE id = ?`,
      values
    );

    return User.findById(id);
  },

  /**
   * Increment stats after a quiz is completed.
   */
  async incrementStats(id, { xp, streak }) {
    const pool = getPool();
    if (!pool) throw Object.assign(new Error('Database unavailable'), { statusCode: 503 });

    await pool.execute(
      `UPDATE users
       SET xp_total    = xp_total + ?,
           quizzes_done = quizzes_done + 1,
           best_streak  = GREATEST(best_streak, ?)
       WHERE id = ?`,
      [xp || 0, streak || 0, id]
    );
  },
};

module.exports = User;
