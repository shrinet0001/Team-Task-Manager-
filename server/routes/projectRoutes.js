const express = require('express');
const Project = require('../models/Project');
const { auth, authorize } = require('../middleware/auth');
const router = express.Router();

// Get all projects for current user
router.get('/', auth, async (req, res) => {
  try {
    const projects = await Project.find({
      $or: [{ owner: req.user._id }, { members: req.user._id }]
    }).populate('owner members', 'name email avatar');
    res.send(projects);
  } catch (e) {
    res.status(500).send(e);
  }
});

// Create project (Admin only)
router.post('/', auth, authorize(['Admin']), async (req, res) => {
  try {
    const project = new Project({
      ...req.body,
      owner: req.user._id
    });
    await project.save();
    res.status(201).send(project);
  } catch (e) {
    res.status(400).send(e);
  }
});

// Get single project
router.get('/:id', auth, async (req, res) => {
  try {
    const project = await Project.findOne({
      _id: req.params.id,
      $or: [{ owner: req.user._id }, { members: req.user._id }]
    }).populate('owner members', 'name email avatar');
    if (!project) return res.status(404).send();
    res.send(project);
  } catch (e) {
    res.status(500).send(e);
  }
});

module.exports = router;
