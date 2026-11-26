// contact_routes.js - routes to contact collection in the database
// Author: Darryn
// Centennial College - Fall 2026

//=============================================================
//                          IMPORTS
//=============================================================

// import express, create the router & import the auth middleware
const express = require('express');
const router = express.Router();
const { requireAuth, requireAdmin } = require('../middleware/require_auth');

// import the contact controller
const {
    getAllContacts,
    deleteAllContacts,
    getContact,
    createContact,
    deleteContact,
    updateContact,
} = require('../controllers/contact_controller');


//=============================================================
//                       CONTACT ROUTES
//=============================================================

// GET all contacts (admin only)
router.get('/', requireAuth, requireAdmin, getAllContacts);

// GET a single contact (admin only)
router.get('/:id', requireAuth, requireAdmin, getContact);

// POST a new contact (any signed-in user)
router.post('/', requireAuth, createContact);

// DELETE all contacts (admin only)
router.delete('/', requireAuth, requireAdmin, deleteAllContacts);

// DELETE a contact (admin only)
router.delete('/:id', requireAuth, requireAdmin, deleteContact);

// PUT updates to a contact (admin only)
router.put('/:id', requireAuth, requireAdmin, updateContact);


//=============================================================
//                          EXPORTS
//=============================================================

// export the router
module.exports = router;