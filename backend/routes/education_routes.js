// education_routes.js - routes to education collection in the database
// Author: Darryn
// Centennial College - Fall 2026

//=============================================================
//                          IMPORTS
//=============================================================

// import express, create the router & import the auth middleware
const express = require('express');
const router = express.Router();
const { requireAuth, requireAdmin } = require('../middleware/require_auth');

// import the education controller
const {
    getAllEducations,
    deleteAllEducations,
    getEducation,
    createEducation,
    deleteEducation,
    updateEducation
} = require('../controllers/education_controller');


//=============================================================
//                      EDUCATION ROUTES
//=============================================================

// GET all educations (any signed-in user)
router.get('/', requireAuth, getAllEducations);

// GET a single education (any signed-in user)
router.get('/:id', requireAuth, getEducation);

// POST a new education (admin only)
router.post('/', requireAuth, requireAdmin, createEducation);

// DELETE all educations (admin only)
router.delete('/', requireAuth, requireAdmin, deleteAllEducations);

// DELETE an education (admin only)
router.delete('/:id', requireAuth, requireAdmin, deleteEducation);

// PUT updates to an education (admin only)
router.put('/:id', requireAuth, requireAdmin, updateEducation);


//=============================================================
//                          EXPORTS
//=============================================================

// export the router
module.exports = router;
