const mongoose = require('mongoose');

const BadgeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  description: {
    type: String,
    required: true
  },
  icon: {
    type: String, // emoji or icon name
    required: true
  },
  skill: {
    type: String,
    required: true
  },
  requiredScore: {
    type: Number,
    required: true // minimum score to earn this badge
  },
  tier: {
    type: String,
    enum: ['Bronze', 'Silver', 'Gold'],
    default: 'Bronze'
  }
}, { timestamps: true });

module.exports = mongoose.model('Badge', BadgeSchema);