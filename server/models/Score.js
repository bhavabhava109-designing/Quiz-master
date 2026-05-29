const { getPool } = require('../config/db');

const Score = {
  /**
   * Record a new score entry.
   * quiz_id is a MongoDB ObjectId string.
   */
  async create({ user_id, quiz_id, score, total_questions, correct_answers, accuracy, best_streak, time_taken }) {
    const pool = getPool();
    if (!pool) throw Object.assign(new Error('Database unavailable'), { statusCode: 503 });

    const [result] = await pool.execute(
      `INSERT INTO scores (user_id, quiz_id, score, total_questions, correct_answers, accuracy, best_streak, time_taken)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        user_id,
        String(quiz_id),
        score,
        total_questions || 0,
        correct_answers || 0,
        accuracy || 0,
        best_streak || 0,
        time_taken || 0,
      ]
    );

    // Update user XP and stats
    await pool.execute(
      `UPDATE users SET xp_total = xp_total + ?, quizzes_done = quizzes_done + 1,
       best_streak = GREATEST(best_streak, ?) WHERE id = ?`,
      [score, best_streak || 0, user_id]
    );

    return { id: result.insertId, user_id, quiz_id, score };
  },

  /**
   * Get scores for a specific user.
   */
  async findByUser(user_id, { quiz_id, limit = 50, offset = 0 } = {}) {
    const pool = getPool();
    if (!pool) throw Object.assign(new Error('Database unavailable'), { statusCode: 503 });

    let sql = `SELECT * FROM scores WHERE user_id = ?`;
    const params = [user_id];

    if (quiz_id) {
      sql += ' AND quiz_id = ?';
      params.push(String(quiz_id));
    }

    sql += ' ORDER BY completed_at DESC LIMIT ? OFFSET ?';
    params.push(limit, offset);

    const [rows] = await pool.execute(sql, params);
    return rows;
  },

  /**
   * Get the global leaderboard (top scores).
   */
  async leaderboard({ quiz_id, limit = 20 } = {}) {
    const pool = getPool();
    if (!pool) throw Object.assign(new Error('Database unavailable'), { statusCode: 503 });

    let sql;
    const params = [];

    if (quiz_id) {
      sql = `SELECT s.id, s.score, s.accuracy, s.best_streak, s.time_taken, s.completed_at,
                    s.quiz_id, u.id AS user_id, u.username, u.avatar_json
             FROM scores s
             JOIN users u ON s.user_id = u.id
             WHERE s.quiz_id = ?
             ORDER BY s.score DESC, s.time_taken ASC
             LIMIT ?`;
      params.push(String(quiz_id), limit);
    } else {
      // Global leaderboard – aggregate best score per user
      sql = `SELECT u.id AS user_id, u.username, u.avatar_json, u.xp_total,
                    MAX(s.score) AS best_score,
                    MAX(s.best_streak) AS best_streak,
                    COUNT(s.id) AS total_games,
                    AVG(s.accuracy) AS avg_accuracy
             FROM users u
             LEFT JOIN scores s ON u.id = s.user_id
             GROUP BY u.id
             ORDER BY u.xp_total DESC
             LIMIT ?`;
      params.push(limit);
    }

    const [rows] = await pool.execute(sql, params);
    return rows;
  },

  /**
   * Get stats summary for a user.
   */
  async getUserStats(user_id) {
    const pool = getPool();
    if (!pool) throw Object.assign(new Error('Database unavailable'), { statusCode: 503 });

    const [rows] = await pool.execute(
      `SELECT COUNT(*) AS total_games,
              SUM(score) AS total_score,
              AVG(accuracy) AS avg_accuracy,
              MAX(best_streak) AS best_streak,
              MAX(score) AS best_score,
              SUM(time_taken) AS total_time
       FROM scores WHERE user_id = ?`,
      [user_id]
    );
    return rows[0] || {};
  },
};

module.exports = Score;
