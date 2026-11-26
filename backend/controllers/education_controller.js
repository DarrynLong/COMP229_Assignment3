// education_controller.js - controller for handling education-related requests
// Author: Darryn
// Centennial College - Fall 2026

//=============================================================
//                          IMPORTS
//=============================================================

// import the education model & mongoose
const Education = require('../models/education_model');
const mongoose = require('mongoose');


//=============================================================
//                      REQUEST HANDLERS
//=============================================================

// get all educations, most recent completion date first
const getAllEducations = async (req, res) => {
    try {
        const educations = await Education.find({}).sort({ completion: -1 });
        res.status(200).json(educations);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// delete all educations
const deleteAllEducations = async (req, res) => {
    try {
        const result = await Education.deleteMany({});
        res.status(200).json({
            message: 'All educations deleted successfully',
            deletedCount: result.deletedCount
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// get a single education
const getEducation = async (req, res) => {

    // destructure the request params to get the education id
    const { id } = req.params;

    // check if the id is a valid mongoose ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'Education not found' });
    }

    // find the education by id
    const education = await Education.findById(id);

    // check if the education exists
    if (!education) {
        return res.status(404).json({ error: 'Education not found' });
    }

    res.status(200).json(education);
};

// create a new education
const createEducation = async (req, res) => {

    // destructure the request body to get the education details
    const { title, place, credential, email, completion, current, description } = req.body;

    // create the new education document in the database
    try {
        const newEducation = await Education.create({
            title,
            place,
            credential,
            email,
            completion,
            current,
            description
        });
        res.status(201).json(newEducation);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// delete an education
const deleteEducation = async (req, res) => {

    // destructure the request params to get the education id
    const { id } = req.params;

    // check if the id is a valid mongoose ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'Education not found' });
    }

    // find the education by id and delete it
    const education = await Education.findOneAndDelete({ _id: id });

    // check if the education exists
    if (!education) {
        return res.status(404).json({ error: 'Education not found' });
    }

    res.status(200).json({ message: 'Education deleted successfully' });
};

// update an education
const updateEducation = async (req, res) => {

    // destructure the request params to get the education id
    const { id } = req.params;

    // check if the id is a valid mongoose ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'Education not found' });
    }

    // find the education by id and update it
    const education = await Education.findOneAndUpdate(
        { _id: id },
        { ...req.body },
        { returnDocument: 'after', runValidators: true }
    );

    // check if the education exists
    if (!education) {
        return res.status(404).json({ error: 'Education not found' });
    }

    res.status(200).json(education);
};


//=============================================================
//                          EXPORTS
//=============================================================

// export the request handlers to be used in the routes
module.exports = {
    getAllEducations,
    deleteAllEducations,
    getEducation,
    createEducation,
    deleteEducation,
    updateEducation
};
