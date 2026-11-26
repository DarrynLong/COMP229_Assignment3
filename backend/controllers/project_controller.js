// project_controller.js - controller for handling project-related requests
// Author: Darryn
// Centennial College - Fall 2026

//=============================================================
//                          IMPORTS
//=============================================================

// import the project model & mongoose
const Project = require('../models/project_model');
const mongoose = require('mongoose');


//=============================================================
//                      REQUEST HANDLERS
//=============================================================

// get all projects, most recent completion date first
const getAllProjects = async (req, res) => {
    try {
        const projects = await Project.find({}).sort({ completion: -1 });
        res.status(200).json(projects);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// delete all projects
const deleteAllProjects = async (req, res) => {
    try {
        const result = await Project.deleteMany({});
        res.status(200).json({
            message: 'All projects deleted successfully',
            deletedCount: result.deletedCount
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// get a single project
const getProject = async (req, res) => {

    // destructure the request params to get the project id
    const { id } = req.params;

    // check if the id is a valid mongoose ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'Project not found' });
    }

    // find the project by id
    const project = await Project.findById(id);

    // check if the project exists
    if (!project) {
        return res.status(404).json({ error: 'Project not found' });
    }

    res.status(200).json(project);
};

// create a new project
const createProject = async (req, res) => {

    // destructure the request body to get the project details
    const { title, firstname, lastname, email, completion, current, description, type, image } = req.body;

    // create the new project document in the database
    try {
        const newProject = await Project.create({
            title,
            firstname,
            lastname,
            email,
            completion,
            current,
            description,
            type,
            image
        });
        res.status(201).json(newProject);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// delete a project
const deleteProject = async (req, res) => {

    // destructure the request params to get the project id
    const { id } = req.params;

    // check if the id is a valid mongoose ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'Project not found' });
    }

    // find the project by id and delete it
    const project = await Project.findOneAndDelete({ _id: id });

    // check if the project exists
    if (!project) {
        return res.status(404).json({ error: 'Project not found' });
    }

    res.status(200).json({ message: 'Project deleted successfully' });
};

// update a project
const updateProject = async (req, res) => {

    // destructure the request params to get the project id
    const { id } = req.params;

    // check if the id is a valid mongoose ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'Project not found' });
    }

    // find the project by id and update it
    const project = await Project.findOneAndUpdate(
        { _id: id },
        { ...req.body },
        { returnDocument: 'after', runValidators: true }
    );

    // check if the project exists
    if (!project) {
        return res.status(404).json({ error: 'Project not found' });
    }

    res.status(200).json(project);
};


//=============================================================
//                          EXPORTS
//=============================================================

// export the request handlers to be used in the routes
module.exports = {
    getAllProjects,
    deleteAllProjects,
    getProject,
    createProject,
    deleteProject,
    updateProject
};
