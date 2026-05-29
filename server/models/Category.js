const mongoose = require('mongoose');

/* ══════════════════════════════════════════════════════
   Category Schema (MongoDB)
   Stores quiz categories with metadata
   ══════════════════════════════════════════════════════ */
const categorySchema = new mongoose.Schema({
  name:        { type: String, required: true, unique: true, trim: true },
  slug:        { type: String, required: true, unique: true, lowercase: true, trim: true },
  icon:        { type: String, default: '📂' },
  description: { type: String, default: '', trim: true },
  color:       { type: String, default: '#ea580c' },
  quiz_count:  { type: Number, default: 0 },
  is_active:   { type: Boolean, default: true },
  sort_order:  { type: Number, default: 0 },
}, {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
});

// Auto-generate slug from name before save
categorySchema.pre('validate', function (next) {
  if (this.isModified('name') && !this.slug) {
    this.slug = this.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }
  next();
});

module.exports = mongoose.model('Category', categorySchema);
