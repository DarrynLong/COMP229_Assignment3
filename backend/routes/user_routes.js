// user_routes.js - routes to user collection in the database
// Author: Darryn
// Centennial College - Fall 2026

//=============================================================
//                          IMPORTS
//=============================================================

// import express, create the router & import the auth middleware
const express = require('express');
const router = express.Router();
const { requireAuth, requireAdmin } = require('../middleware/require_auth');

// import the user controller
const {
    getAllUsers,
    deleteAllUsers,
    getUser,
    createUser,
    deleteUser,
    updateUser
} = require('../controllers/user_controller');


//=============================================================
//                        USER ROUTES
//=============================================================

// require a signed-in admin for every user route below
router.use(requireAuth, requireAdmin);

// GET all users
router.get('/', getAllUsers);

// GET a single user
router.get('/:id', getUser);

// POST a new user
router.post('/', createUser);

// DELETE all users
router.delete('/', deleteAllUsers);

// DELETE a user
router.delete('/:id', deleteUser);

// PUT updates to a user
router.put('/:id', updateUser);


//=============================================================
//                          EXPORTS
//=============================================================

// export the router
module.exports = router;
