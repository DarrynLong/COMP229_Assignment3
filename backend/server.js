// server.js - main server file for the application
// Author: Darryn
// Centennial College - Fall 2026

//=============================================================
//                          IMPORTS
//=============================================================

// load the variables from the backend .env file
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

// import express
const express = require('express');

// import routes
const contactRoutes = require('./routes/contact_routes');
const projectRoutes = require('./routes/project_routes');
const educationRoutes = require('./routes/education_routes');
const userRoutes = require('./routes/user_routes');
const authRoutes = require('./routes/auth_routes');

// express app
const app = express();

// import mongoose
const mongoose = require('mongoose');


//=============================================================
//                         MIDDLEWARE
//=============================================================

// parse JSON request bodies
app.use(express.json());

// stop the server from starting when JWT_SECRET is missing
if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is required in the backend .env file');
}

// log the path and method of each request
app.use((req, res, next) => {
    console.log(req.path, req.method);
    next();
});


//=============================================================
//                           ROUTES
//=============================================================

// backend health check
app.get('/', (req, res) => {
    res.status(200).json({ message: 'Welcome to my Portfolio application.' });
});

// connect the API routes
app.use('/api/contacts', contactRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/educations', educationRoutes);
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);

// return a JSON 404 for unknown API routes
app.use('/api', (req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// return a JSON error for anything thrown inside a route (400 for bad data, 500 otherwise)
app.use((error, req, res, next) => {
    console.log(error);
    const status = error.name === 'ValidationError' || error.name === 'CastError' ? 400 : 500;
    res.status(status).json({ error: error.message || 'Server error' });
});


//=============================================================
//                       CONNECT TO DB
//=============================================================

// connect to the database
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        // listen for requests
        app.listen(process.env.PORT, () => {
        console.log('Connected to the database and listening for requests on port ' + process.env.PORT);
        });
    })
    .catch((error) => {
        console.log(error);
    });