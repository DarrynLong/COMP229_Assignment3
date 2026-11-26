// require_auth.js - middleware that protects routes with a JWT
// Author: Darryn
// Centennial College - Fall 2026

//=============================================================
//                          IMPORTS
//=============================================================

// import jsonwebtoken & the user model
const jwt = require('jsonwebtoken');
const User = require('../models/user_model');


//=============================================================
//                         MIDDLEWARE
//=============================================================

// verify the Bearer token and attach the signed-in user to the request
const requireAuth = async (req, res, next) => {

    // check that the request has a Bearer token
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Authorization token required' });
    }

    // take the token from the "Bearer <token>" header
    const token = authorization.split(' ')[1];

    // verify the token with the JWT secret
    let decodedToken;
    try {
        decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        return res.status(401).json({ error: 'Invalid or expired token' });
    }

    // find the user in the database so deleted accounts and role changes apply right away
    const user = await User.findById(decodedToken.userId).select('_id role');

    // check if the user exists
    if (!user) {
        return res.status(401).json({ error: 'User no longer exists' });
    }

    // attach the user id and role to the request
    req.userId = user._id.toString();
    req.userRole = user.role;
    next();
};

// allow only admin users through, using the role set by requireAuth
const requireAdmin = (req, res, next) => {
    if (req.userRole !== 'admin') {
        return res.status(403).json({ error: 'Admin access required' });
    }
    next();
};


//=============================================================
//                          EXPORTS
//=============================================================

// export the middleware to be used in the routes
module.exports = { requireAuth, requireAdmin };
