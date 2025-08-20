import Project from '../models/Project.js';
import asyncHandler from '../utils/asyncHandler.js';

// @desc    Get all projects
export const getProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find().sort({ createdAt: -1 });
  res.json(projects);
});

// @desc    Add new project
export const addProject = asyncHandler(async (req, res) => {
  const { title, description, image, link } = req.body;

  const project = await Project.create({ title, description, image, link });
  res.status(201).json(project);
});
