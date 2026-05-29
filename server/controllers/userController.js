const User = require('../models/User');

/**
 * GET /api/users/profile  (auth required)
 */
async function getProfile(req, res, next) {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }
    res.json({ user });
  } catch (err) {
    next(err);
  }
}

/**
 * PUT /api/users/profile  (auth required)
 */
async function updateProfile(req, res, next) {
  try {
    const { username, avatar_json } = req.body;

    // ── Validation ──────────────────────────────────────────
    if (username !== undefined) {
      if (typeof username !== 'string' || username.trim().length < 2 || username.trim().length > 100) {
        return res.status(400).json({ error: 'Username must be 2–100 characters.' });
      }
    }

    const fieldsToUpdate = {};
    if (username !== undefined) fieldsToUpdate.username = username.trim();
    if (avatar_json !== undefined) fieldsToUpdate.avatar_json = avatar_json;

    if (Object.keys(fieldsToUpdate).length === 0) {
      return res.status(400).json({ error: 'No valid fields provided to update.' });
    }

    const updated = await User.update(req.user.id, fieldsToUpdate);
    if (!updated) {
      return res.status(404).json({ error: 'User not found.' });
    }

    res.json({ message: 'Profile updated.', user: updated });
  } catch (err) {
    next(err);
  }
}

module.exports = { getProfile, updateProfile };
