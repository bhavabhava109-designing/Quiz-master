const mysql = require('mysql2/promise');

let pool = null;

/**
 * Initialise the MySQL connection pool.
 * Returns the pool on success, or null if the DB is unreachable.
 */
async function initMySQL() {
  try {
    pool = mysql.createPool({
      host: process.env.MYSQL_HOST || 'localhost',
      port: parseInt(process.env.MYSQL_PORT, 10) || 3306,
      user: process.env.MYSQL_USER || 'root',
      password: process.env.MYSQL_PASSWORD || '',
      database: process.env.MYSQL_DATABASE || 'quizmaster',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      enableKeepAlive: true,
      keepAliveInitialDelay: 10000,
    });

    // Verify the connection is actually working
    const connection = await pool.getConnection();
    console.log('✅  MySQL connected successfully');
    connection.release();
    return pool;
  } catch (err) {
    console.warn('⚠️  MySQL connection failed – running without MySQL:', err.message);
    pool = null;
    return null;
  }
}

/**
 * Return the current pool (may be null if MySQL is unavailable).
 */
function getPool() {
  return pool;
}

module.exports = { initMySQL, getPool };
