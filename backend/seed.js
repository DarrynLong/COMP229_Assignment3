// seed.js - creates the admin account and fills in the portfolio content
// Author: Darryn
// Centennial College - Fall 2026

//=============================================================
//                          IMPORTS
//=============================================================

// load the variables from the backend .env file
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

// import mongoose, bcrypt & the models
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/user_model');
const Project = require('./models/project_model');
const Education = require('./models/education_model');


//=============================================================
//                            DATA
//=============================================================

// owner details stored on every project and education entry
const owner = { firstname: 'Darryn', lastname: 'Long', email: 'darrynl.business@gmail.com' };

// projects added to the database (current: true shows "Current" instead of the completion date)
const projects = [
    {
        title: "Hillcrest County",
        type: "Solo Game Project",
        image: "/project-images/HillcrestCounty.png",
        completion: "2026-12-15",
        current: true,
        description: "A current solo game project: a pixel-art farming simulation built around farming, exploration, and a small open world. Development includes gameplay systems, tilemaps, assets, audio, data structures, weather, world simulation, and progression in GameMaker Studio 2."
    },
    {
        title: "BOM",
        type: "Team Game Project",
        image: "/project-images/Bom.png",
        completion: "2026-12-10",
        description: "A 3D multiplayer party game developed as an academic team project. The game focuses on physics-based interaction, environmental destruction, and chaotic multiplayer gameplay, built in Unity."
    },
    {
        title: "OpenGL & C++",
        type: "Personal Studies",
        image: "/project-images/OpenGL.png",
        completion: "2026-12-01",
        current: true,
        description: "An ongoing technical study exploring real-time graphics programming with C++ and OpenGL. Experiments include rendering pipelines, 2D and 3D graphics, shaders, and the underlying systems used to build a custom graphics framework."
    },
    {
        title: "Beneath",
        type: "Team Game Project",
        image: "/project-images/Beneath.png",
        completion: "2026-08-15",
        description: "A team-developed Unity project focused on game art, UI/UX design, and game design. Contributions helped shape the game's visual direction and player experience in collaboration with the development team."
    },
    {
        title: "Smash n' Grab",
        type: "Team Game Jam",
        image: "/project-images/SmashNGrab.png",
        completion: "2026-06-15",
        description: "An award-winning Playdate game created during a one-week game jam. Co-designed and programmed with original visual assets, the project earned a magazine feature and a physical book prize."
    },
    {
        title: "Dark Realms",
        type: "Team Game Project",
        image: "/project-images/DarkRealms.png",
        completion: "2026-04-15",
        description: "A Unity game project inspired by the Halloween Mayhem game jam. Contributions as co-designer, co-developer, and game artist shaped the game's mechanics, visual design, and overall direction."
    },
    {
        title: "Halloween Mayhem",
        type: "Team Game Jam",
        image: "/project-images/HalloweenMayhem.png",
        completion: "2025-10-31",
        description: "A game created for Centennial College's 2025 Fall Game Jam, featuring original visual assets, map design, and a user interface developed in Unity."
    },
    {
        title: "Biscuits",
        type: "Solo Game Jam",
        image: "/project-images/Biscuits.png",
        completion: "2025-07-15",
        description: "A solo game created during a one-week game jam. The full development scope included programming, level design, narrative, visual assets, and sound effects using GameMaker Studio 2."
    },
    {
        title: "Invasion",
        type: "Team Game Project",
        image: "/project-images/Invasion.png",
        completion: "2025-04-15",
        description: "A collaborative game project with contributions spanning design, co-programming, and game art. The project also included development of the initial concept and the team's game design proposal."
    },
    {
        title: "Outbreak",
        type: "Solo Game Project",
        image: "/project-images/outbreak.png",
        completion: "2024-08-15",
        description: "A solo top-down zombie survival game focused on exploration, combat, and resource management. The project explores enemy behavior, combat systems, world design, and survival mechanics in GameMaker Studio 2."
    },
    {
        title: "Tic Tic Boom",
        type: "Solo Game Project",
        image: "/project-images/tic-tic-boom.png",
        completion: "2024-03-15",
        description: "A simple puzzle game created to experiment with touch input and mobile interaction. Players must identify the correct door before time runs out, built in GameMaker Studio 2."
    },
    {
        title: "Castle Saver",
        type: "Solo Game Jam",
        image: "/project-images/CastleSaver.png",
        completion: "2023-10-15",
        description: "A first game jam project created during a 72-hour competition. The project included the core gameplay loop, programming, visual assets, and sound effects."
    }
];

// education entries added to the database
const educations = [
    {
        title: 'Game Programming',
        place: 'Centennial College',
        credential: 'Advanced Diploma',
        completion: '2028-04-30',
        current: true,
        description: 'Toronto, ON · GPA: 4.4 / 4.5\n\nI\'m currently studying Game Programming with a focus on software development, interactive systems, and game technology. My studies have covered programming, object-oriented design, databases, operating systems, game development, and 2D/3D production.\n\nRelevant coursework: Object-Oriented Programming (C# / Java) • Database Concepts (Oracle SQL) • Unix / Linux Operating Systems • Web Application Development • 2D & 3D Game Development (Unity) • 2D & 3D Asset Production (Blender / GIMP)'
    },
    {
        title: 'Introduction to Cybersecurity',
        place: 'EC-Council',
        credential: 'Certificate of Completion',
        completion: '2024-06-30',
        description: 'Foundational cybersecurity training covering security concepts, threats, risk awareness, and defensive practices.'
    },
    {
        title: 'Art Fundamentals',
        place: 'Sheridan College',
        credential: 'Certificate',
        completion: '2016-04-30',
        description: 'Oakville, ON\n\nBefore moving into programming, I studied the fundamentals of visual art and design. This gave me a foundation in drawing, painting, colour theory, 2D and 3D design, and visual composition.\n\nAreas of study: Drawing • Painting • Colour Theory • 2D & 3D Design • Sculpture • Visual Composition'
    }
];


//=============================================================
//                            SEED
//=============================================================

// create or update the admin account, then add the portfolio content to empty collections
const seed = async () => {

    // check that the required .env values are set
    const { MONGO_URI, ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

    if (!MONGO_URI || !ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
        throw new Error('MONGO_URI, ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD must be set in backend/.env');
    }

    // connect to the database
    await mongoose.connect(MONGO_URI);

    // create the admin account, or reset its name, password and role if it already exists
    const email = ADMIN_EMAIL.trim().toLowerCase();
    await User.findOneAndUpdate(
        { email },
        { name: ADMIN_NAME.trim(), email, password: await bcrypt.hash(ADMIN_PASSWORD, 10), role: 'admin', updated: new Date() },
        { upsert: true, setDefaultsOnInsert: true, runValidators: true }
    );
    console.log(`Admin account ready: ${email}`);

    // add the projects when the collection is empty
    if (await Project.countDocuments() === 0) {
        await Project.insertMany(projects.map((project) => ({ ...owner, ...project })));
        console.log(`Added ${projects.length} projects`);
    } else {
        console.log('Projects already exist - skipped');
    }

    // add the education entries when the collection is empty
    if (await Education.countDocuments() === 0) {
        await Education.insertMany(educations.map((education) => ({ email: owner.email, ...education })));
        console.log(`Added ${educations.length} education entries`);
    } else {
        console.log('Education already exists - skipped');
    }
};

// run the seed, then disconnect from the database
seed()
    .catch((error) => {
        console.error(error.message);
        process.exitCode = 1;
    })
    .finally(() => mongoose.disconnect());
