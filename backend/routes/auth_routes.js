// auth_routes.js - routes for signing up, signing in, and signing out
// Author: Darryn
// Centennial College - Fall 2026

//=============================================================
//                          IMPORTS
//=============================================================

// import express, create the router & import the auth middleware
const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/require_auth');

// import the auth handlers from the user controller
const {
    signupUser,
    signinUser,
    signoutUser,
    getCurrentUser
} = require('../controllers/user_controller');


//=============================================================
//                        AUTH ROUTES
//=============================================================

// POST a new account (always created with the "user" role)
router.post('/signup', signupUser);

// POST sign in details and receive a JWT
router.post('/signin', signinUser);

// GET sign out confirmation (the client removes its token)
router.get('/signout', signoutUser);

// GET the signed-in user's account
router.get('/me', requireAuth, getCurrentUser);


//=============================================================
//                          EXPORTS
//=============================================================

// export the router
module.exports = router;
