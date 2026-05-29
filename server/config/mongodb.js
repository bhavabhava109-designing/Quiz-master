const mongoose = require('mongoose');

/**
 * Initialise the MongoDB connection via Mongoose.
 * Returns the mongoose instance on success, or null on failure.
 */
async function initMongoDB() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/quizmaster';

  try {
    await mongoose.connect(uri, {
      // Mongoose 7+ defaults are fine; explicit for clarity
      serverSelectionTimeoutMS: 5000,
      heartbeatFrequencyMS: 10000,
    });
    console.log('✅  MongoDB connected successfully');
    return mongoose;
  } catch (err) {
    console.warn('⚠️  MongoDB connection failed – running without MongoDB:', err.message);
    return null;
  }
}

module.exports = { initMongoDB };
