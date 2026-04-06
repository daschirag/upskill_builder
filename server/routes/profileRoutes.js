const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  getPublicProfile
} = require('../controllers/profileController');
const { protect } = require('../middleware/authMiddleware');

// GET /api/profile  — my profile (private)
router.get('/', protect, getProfile);

// PUT /api/profile  — update my profile (private)
router.put('/', protect, updateProfile);

// GET /api/profile/:username  — public profile
router.get('/:username', getPublicProfile);

module.exports = router;