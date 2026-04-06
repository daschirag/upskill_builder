const Assessment = require('../models/Assessment');
const User = require('../models/User');
const Badge = require('../models/Badge');
const { questions } = require('../data/questions');

// @desc    Get questions for a skill
// @route   GET /api/assessments/questions/:skill
// @access  Private
const getQuestions = async (req, res) => {
  try {
    const skill = req.params.skill;
    const skillQuestions = questions[skill];

    if (!skillQuestions) {
      return res.status(404).json({
        success: false,
        message: 'No questions found for this skill'
      });
    }

    // Send questions WITHOUT correct answers
    const sanitized = skillQuestions.map(({ question, options, id }) => ({
      id, question, options
    }));

    res.status(200).json({ success: true, questions: sanitized });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Submit assessment answers + calculate score
// @route   POST /api/assessments/submit
// @access  Private
const submitAssessment = async (req, res) => {
  try {
    const { skill, answers, timeTaken } = req.body;
    const skillQuestions = questions[skill];

    if (!skillQuestions) {
      return res.status(404).json({ success: false, message: 'Skill not found' });
    }

    // Calculate score
    let correctAnswers = 0;
    skillQuestions.forEach((q) => {
      if (answers[q.id] === q.correct) correctAnswers++;
    });

    const totalQuestions = skillQuestions.length;
    const score = Math.round((correctAnswers / totalQuestions) * 100);
    const passed = score >= 70;

    // Save assessment
    const assessment = await Assessment.create({
      user: req.user.id,
      skill,
      score,
      totalQuestions,
      correctAnswers,
      timeTaken,
      passed
    });

    // Update user total score + count
    await User.findByIdAndUpdate(req.user.id, {
      $inc: { totalScore: score, assessmentsTaken: 1 }
    });

    // Award badge if passed
    let badge = null;
    if (passed) {
      const tier = score >= 90 ? 'Gold' : score >= 80 ? 'Silver' : 'Bronze';
      badge = await Badge.findOne({ skill, tier });

      if (badge) {
        await User.findByIdAndUpdate(req.user.id, {
          $addToSet: { badges: badge._id }
        });
      }
    }

    res.status(200).json({
      success: true,
      score,
      correctAnswers,
      totalQuestions,
      passed,
      badge,
      assessment
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all my assessments
// @route   GET /api/assessments
// @access  Private
const getMyAssessments = async (req, res) => {
  try {
    const assessments = await Assessment.find({ user: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, assessments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get leaderboard
// @route   GET /api/assessments/leaderboard
// @access  Private
const getLeaderboard = async (req, res) => {
  try {
    const users = await User.find({ isPublic: true })
      .select('username avatar totalScore assessmentsTaken badges')
      .populate('badges', 'name icon tier')
      .sort({ totalScore: -1 })
      .limit(20);

    res.status(200).json({ success: true, users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getQuestions, submitAssessment, getMyAssessments, getLeaderboard };