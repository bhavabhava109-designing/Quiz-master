const mongoose = require('mongoose');

const playerSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    username: { type: String, required: true },
    avatarJson: { type: String, default: null },
    isReady: { type: Boolean, default: false },
    isConnected: { type: Boolean, default: true },
  },
  { _id: false }
);

const gameSessionSchema = new mongoose.Schema(
  {
    roomCode: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
      index: true,
    },
    players: {
      type: [playerSchema],
      default: [],
      validate: [
        (arr) => arr.length <= 10,
        'A game session supports a maximum of 10 players.',
      ],
    },
    quizId: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ['waiting', 'in_progress', 'completed', 'cancelled'],
      default: 'waiting',
    },
    currentQuestion: {
      type: Number,
      default: 0,
    },
    scores: {
      type: Map,
      of: Number,
      default: {},
    },
  },
  {
    timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' },
  }
);

// Auto-expire completed/cancelled sessions after 24 hours
gameSessionSchema.index({ updatedAt: 1 }, { expireAfterSeconds: 86400 });

module.exports = mongoose.model('GameSession', gameSessionSchema);
