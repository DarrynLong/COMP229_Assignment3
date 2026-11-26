// project_routes.js - routes to project collection in the database
// Author: Darryn
// Centennial College - Fall 2026

//=============================================================
//                          IMPORTS
//=============================================================

// import express, create the router & import the auth middleware
const express = require('express');
const router = express.Router();
const { requireAuth, requireAdmin } = require('../middleware/require_auth');

// import the project controller
const {
    getAllProjects,
    deleteAllProjects,
    getProject,
    createProject,
    deleteProject,
    updateProject
} = require('../controllers/project_controller');


//=============================================================
//                       PROJECT ROUTES
//=============================================================

// GET all projects (any signed-in user)
router.get('/', requireAuth, getAllProjects);

// GET a single project (any signed-in user)
router.get('/:id', requireAuth, getProject);

// POST a new project (admin only)
router.post('/', requireAuth, requireAdmin, createProject);

// DELETE all projects (admin only)
router.delete('/', requireAuth, requireAdmin, deleteAllProjects);

// DELETE a project (admin only)
router.delete('/:id', requireAuth, requireAdmin, deleteProject);

// PUT updates to a project (admin only)
router.put('/:id', requireAuth, requireAdmin, updateProject);


//=============================================================
//                          EXPORTS
//=============================================================

// export the router
module.exports = router;
