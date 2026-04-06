const User = require('../models/User');
const Project = require('../models/Project');
const Assessment = require('../models/Assessment');

// @desc    Get my profile
// @route   GET /api/profile
// @access  Private
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('badges')
      .select('-password');

    const projects = await Project.find({ user: req.user.id })
      .sort({ createdAt: -1 });

    const assessments = await Assessment.find({ user: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      user,
      projects,
      assessments
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update my profile
// @route   PUT /api/profile
// @access  Private
const updateProfile = async (req, res) => {
  try {
    const { bio, avatar, skills, isPublic } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { bio, avatar, skills, isPublic },
      { new: true, runValidators: true }
    ).select('-password');

    res.status(200).json({
      success: true,
      user: updatedUser
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get public profile by username
// @route   GET /api/profile/:username
// @access  Public
const getPublicProfile = async (req, res) => {
  try {
    const user = await User.findOne({ 
      username: req.params.username,
      isPublic: true 
    }).populate('badges').select('-password -email');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Profile not found or set to private'
      });
    }

    const projects = await Project.find({ user: user._id })
      .sort({ createdAt: -1 });

    const assessments = await Assessment.find({ user: user._id })
      .sort({ score: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      user,
      projects,
      assessments
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getProfile, updateProfile, getPublicProfile };