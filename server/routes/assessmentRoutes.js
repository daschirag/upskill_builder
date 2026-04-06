const express = require('express');
const router = express.Router();
const {
  getQuestions,
  submitAssessment,
  getMyAssessments,
  getLeaderboard
} = require('../controllers/assessmentController');
const { protect } = require('../middleware/authMiddleware');

// All assessment routes are protected
router.use(protect);

// GET  /api/assessments              — get my assessments
router.get('/', getMyAssessments);

// GET  /api/assessments/leaderboard  — leaderboard
router.get('/leaderboard', getLeaderboard);

// GET  /api/assessments/questions/:skill — get questions
router.get('/questions/:skill', getQuestions);

// POST /api/assessments/submit       — submit answers
router.post('/submit', submitAssessment);

module.exports = router;