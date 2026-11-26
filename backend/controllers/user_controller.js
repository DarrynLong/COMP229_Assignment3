// user_controller.js - controller for handling user-related requests
// Author: Darryn
// Centennial College - Fall 2026

//=============================================================
//                          IMPORTS
//=============================================================

// import the user model, mongoose, bcrypt & jsonwebtoken
const User = require('../models/user_model');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


//=============================================================
//                      REQUEST HANDLERS
//=============================================================

// get all users, newest first
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}).sort({ created: -1 });
        res.status(200).json(users.map(userResponse));
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// create a JSON Web Token for an authenticated user
const createToken = (userId) => jwt.sign(
    { userId: userId.toString() },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
);

// build the user object sent to the client, without the password
const userResponse = (user) => ({
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    created: user.created,
    updated: user.updated
});

// register a new user account
const signupUser = async (req, res) => {

    // destructure the request body to get the account details
    const { name, email, password } = req.body;

    // check that every required field was sent
    if (!name || !email || !password) {
        return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    try {
        // check if the email is already registered
        const normalizedEmail = email.trim().toLowerCase();
        const existingUser = await User.findOne({ email: normalizedEmail });

        if (existingUser) {
            return res.status(409).json({ error: 'Email is already registered' });
        }

        // hash the password and create the new user document in the database
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword
        });

        res.status(201).json({
            message: 'User registered successfully',
            user: userResponse(user)
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// authenticate a user and return a JSON Web Token
const signinUser = async (req, res) => {

    // destructure the request body to get the login details
    const { email, password } = req.body;

    // check that every required field was sent
    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
    }

    try {
        // find the user by email, including the password field
        const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');

        // check that the user exists and the password matches
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        res.status(200).json({
            message: 'Sign in successful',
            token: createToken(user._id),
            user: userResponse(user)
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// confirm sign out (the client removes its stored token)
const signoutUser = (req, res) => {
    res.status(200).json({ message: 'Sign out successful' });
};

// get the signed-in user's account
const getCurrentUser = async (req, res) => {
    try {
        // find the user by the id set in requireAuth
        const user = await User.findById(req.userId);

        // check if the user exists
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.status(200).json(userResponse(user));
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// delete all users
const deleteAllUsers = async (req, res) => {
    try {
        const result = await User.deleteMany({});
        res.status(200).json({
            message: 'All users deleted successfully',
            deletedCount: result.deletedCount
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// get a single user
const getUser = async (req, res) => {

    // destructure the request params to get the user id
    const { id } = req.params;

    // check if the id is a valid mongoose ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'User not found' });
    }

    // find the user by id
    const user = await User.findById(id);

    // check if the user exists
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json(userResponse(user));
};

// create a new user
const createUser = async (req, res) => {

    // destructure the request body to get the user details
    const { name, email, password, role, created, updated } = req.body;

    // check that every required field was sent
    if (!name || !email || !password) {
        return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    // hash the password and create the new user document in the database
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await User.create({
            name,
            email: email.trim().toLowerCase(),
            password: hashedPassword,
            role,
            created,
            updated
        });
        res.status(201).json(userResponse(newUser));
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// delete a user
const deleteUser = async (req, res) => {

    // destructure the request params to get the user id
    const { id } = req.params;

    // check if the id is a valid mongoose ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'User not found' });
    }

    // find the user by id and delete it
    const user = await User.findOneAndDelete({ _id: id });

    // check if the user exists
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json({ message: 'User deleted successfully' });
};

// update a user
const updateUser = async (req, res) => {

    // destructure the request params to get the user id
    const { id } = req.params;

    // check if the id is a valid mongoose ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'User not found' });
    }

    // set the updated date and hash the new password if one was sent
    const updates = { ...req.body, updated: new Date() };

    if (updates.password) {
        updates.password = await bcrypt.hash(updates.password, 10);
    }

    // find the user by id and update it
    const user = await User.findOneAndUpdate({ _id: id }, updates, { returnDocument: 'after', runValidators: true });

    // check if the user exists
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json(userResponse(user));
};


//=============================================================
//                          EXPORTS
//=============================================================

// export the request handlers to be used in the routes
module.exports = {
    getAllUsers,
    deleteAllUsers,
    signupUser,
    signinUser,
    signoutUser,
    getCurrentUser,
    getUser,
    createUser,
    deleteUser,
    updateUser
};
