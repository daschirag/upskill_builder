const express = require('express');
const router = express.Router();
const {
  getProjects,
  createProject,
  updateProject,
  deleteProject
} = require('../controllers/projectController');
const { protect } = require('../middleware/authMiddleware');

// All project routes are protected
router.use(protect);

// GET  /api/projects       — get all my projects
// POST /api/projects       — create new project
router.route('/')
  .get(getProjects)
  .post(createProject);

// PUT    /api/projects/:id — update project
// DELETE /api/projects/:id — delete project
router.route('/:id')
  .put(updateProject)
  .delete(deleteProject);

module.exports = router;