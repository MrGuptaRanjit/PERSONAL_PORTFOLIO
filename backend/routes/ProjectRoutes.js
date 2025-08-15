const express = require('express');
const router = express.Router();
const Project = require('../models/Project');

// Get all projects
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a new project
router.post('/', async (req, res) => {
  try {
    const { title, description, techStack, githubLink, liveLink, image } = req.body;
    const newProject = new Project({ title, description, techStack, githubLink, liveLink, image });
    await newProject.save();
    res.status(201).json({ success: true, project: newProject });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
