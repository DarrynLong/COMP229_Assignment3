// education_model.js - model for the education collection in the database
// Author: Darryn
// Centennial College - Fall 2026

//=============================================================
//                          IMPORTS
//=============================================================

// import mongoose & schema
const mongoose = require('mongoose');
const Schema = mongoose.Schema;


//=============================================================
//                           SCHEMA
//=============================================================

// create a schema for the education collection
const educationSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    place: {
        type: String,
        required: true
    },
    credential: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    completion: {
        type: Date,
        required: true
    },
    current: {
        type: Boolean,
        default: false
    },
    description: {
        type: String,
        required: true
    }
}, {
    collection: 'educations'
});


//=============================================================
//                          EXPORTS
//=============================================================

// export the model to be used in other files
module.exports = mongoose.model('Education', educationSchema);
