// middleware.js
/* Load environment variables from a .env 
file using the dotenv package*/
require('dotenv').config();
// Import Required modules and packages
const jwt = require('jsonwebtoken');// Import the JSON Web Token (JWT) library
const { rateLimit } = require('express-rate-limit');// Import the express-rate-limit package
const bcrypt = require('bcrypt');// Import the bcrypt library

// Extract enviromental variables
const secretKey = process.env.JWT_SECRET_KEY || 'secretKey';

// Industry standard, balances security and performance
const SALT_ROUNDS = 10; // Number of hashing rounds 
/*=============================
JWT VERIFICATION MIDDLEWARE
 ====================================*/ 
//Middleware function to check and verify a JWT token from the 'token' header
const checkJwtToken = (req, res, next) => {
    console.log('[DEBUG: middleware.js] [checkJwtToken] Middleware triggered');
    try {
        let authHeader = req.headers.authorization || '';

        if (!authHeader || !authHeader.startsWith('Bearer')) {
            console.warn('[WARN: middleware.js ,checkJwtToken] Authorization header missing or malformed');
            return res.status(401).json(// Respond with a 401 (Unauthorised) status code and an error message
                { success: false,message: 'Access denied. No token provided.'}
            );
        }
        const token = authHeader.split(' ')[1];// Extract the actual token part after "Bearer "

        //Conditional rendering to check if the token is present
        if (!token) {
            console.warn('[WARN: middleware.js, checkJwtToken] Token is empty after split');
            return res.status(401).json(// Respond with a 401 (Unauthorised) status code and an error message
                {success: false, message: 'Access denied. No token provided.'}
            );
        }

        const decoded = jwt.verify(token, secretKey)// Verify and decode the JWT using the secret key
        req.user = decoded;

        console.log('[SUCCESS: middleware.js, checkJwtToken ]: Token provided');
        next()// Call the next middleware or route handler

    } catch (error) {
        console.error('[ERROR: middleware.js] No token attatched to the request', error.message);//Log an error message in the console for debugging purposes
       
        // Provide specific error messages based on JWT error type
        if (error.name === 'TokenExpiredError') {
            console.error('[ERROR: middleware.js, checkJwtToken]: Token expired');
            return res.status(401).json( // Respond with a 401 (Unauthorized) status code with an error message 
                {success: false, message: 'Token has expired. Please login again.'}//JSON message
            );
        } else if (error.name === 'JsonWebTokenError') {
            console.error('[ERROR: middleware.js, checkJwtToken]: Invalid token');// Log an error message in the console for debugging purposes
            return res.status(401).json({ // Respond with a 401 (Unauthorized) status code with an error message 
                success: false, message: 'Invalid token. Please login again.'
            });
        }
        return res.status(401).json(// Respond with a 401 (Unauthorized) status code with an error message 
            {success: false, message: 'Invalid or expired token.'}
        );
    }
}
/*=============================
ADMIN CHECK MIDDLEWARE
 ====================================*/
/*Middleware to only allow admin users through. Must run after checkJwtToken.
The role is read from the database (not the token), so a user who removed
their admin status cannot keep using an older token that still says 'admin'*/
const requireAdmin = async (req, res, next) => {
    try {
        const User = require('../models/userSchema');// Required here to keep middleware.js free of model imports at load time
        const user = await User.findById(req.user?.id).select('role').exec();
        if (!user) {
            console.error('[ERROR: middleware.js, requireAdmin] User not found');
            return res.status(404).json({ success: false, message: 'User not found.' });
        }
        if (user.role !== 'admin') {
            console.warn(`[WARN: middleware.js, requireAdmin] User ${req.user.id} is not an admin`);
            return res.status(403).json({ success: false, message: 'Access denied. Admins only.' });// 403 (Forbidden)
        }
        return next();// Call the next middleware or route handler
    } catch (error) {
        console.error('[ERROR: middleware.js, requireAdmin]', error.message);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
}
/*=============================
ROLE MIDDLEWARE
 ====================================*/
/*Middleware to load the user's current role from the database onto req.user.role.
Must run after checkJwtToken. The token role can be out of date (e.g. after
/auth/clearAdmin), so routes that depend on the role should use this value*/
const loadUserRole = async (req, res, next) => {
    try {
        const User = require('../models/userSchema');// Required here to keep middleware.js free of model imports at load time
        const user = await User.findById(req.user?.id).select('role').exec();
        if (!user) {
            console.error('[ERROR: middleware.js, loadUserRole] User not found');
            return res.status(404).json({ success: false, message: 'User not found.' });
        }
        req.user.role = user.role;
        return next();// Call the next middleware or route handler
    } catch (error) {
        console.error('[ERROR: middleware.js, loadUserRole]', error.message);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
}
// Roles that may verify, update and delete incidents
const STAFF_ROLES = ['admin', 'moderator'];
const isStaff = (user) => STAFF_ROLES.includes(user?.role);

/*Middleware to only allow moderator and admin users through.
Must run after checkJwtToken and loadUserRole*/
const requireModerator = (req, res, next) => {
    if (!isStaff(req.user)) {
        console.warn(`[WARN: middleware.js, requireModerator] User ${req.user?.id} is not a moderator or admin`);
        return res.status(403).json({ success: false, message: 'Access denied. Moderators and admins only.' });// 403 (Forbidden)
    }
    return next();
}
/*================================
REQUEST LIMIT MIDDLEWARE
===============================*/
/**Middleware General API rate limiterapplied to sensitive endpoints to limit 
  to 100 requests per 15 minutes per IP*/
const generalRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // Define the time window for rate limiting (15 minutes)
    max: 100, // Limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again later',// Default message returned when the rate limit is exceeded
    standardHeaders: true,// Include standard RateLimit headers in the response
    legacyHeaders: false,// Disable the legacy X-RateLimit-* headers
    // Custom function that runs when the rate limit is exceeded
    handler: (req, res) => {
        console.warn(`[WARN: middleware.js, generalRateLimiter] Rate limit exceeded for IP: ${req.ip}`);// Log a warning message in the console for debugging purposes
        res.status(429).json({//Respond with a 429 (To many requests) status code and an error message
            success: false, message: 'Too many requests, please slow down',
            /*Calculate approximately how many minutes remain until
            the client can make requests again*/
            retryAfter: Math.ceil((req.rateLimit.resetTime - Date.now()) / 1000 / 60) + ' minutes'// minutes until reset
        });
    },
});

/*Rate limiter Middleware to limit login 
requests to 5 attempts per 15 minutes per IP*/
const loginRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // Define the time window for rate limiting (15 minutes)
    max: 5,// Allow a maximum of 5 failed login attempts from the same IP
    message: 'Too many login attempts from this IP, please try again after 15 minutes',// Default message returned when the rate limit is exceeded
     standardHeaders: true, // Include the standard RateLimit HTTP headers
    legacyHeaders: false, // Disable the legacy X-RateLimit-* headers
    skipSuccessfulRequests: true, // Successful logins do not count towards the rate limit
    handler: (req, res) => {// Custom handler executed when the login limit is exceeded
        console.warn(`[WARN: middleware.js, loginRateLimiter] Rate limit exceeded for IP: ${req.ip}`);
        console.error('[ERROR: middleware.js, loginRateLimiter]:Too many login attempts from this IP, please try again after 15 minutes');
        res.status(429).json({//Respond with a 429 (To many requests) status code and an error message
            success: false,
            message: 'Too many login attempts from this IP, please try again after 15 minutes',
            retryAfter: Math.ceil((req.rateLimit.resetTime - Date.now()) / 1000 / 60) + ' minutes'
        });
    }
})
/**Rate limiter middleware to limit registration attempts to 3 per hour per IP to
 help prevent spam account creation*/
const registrationRateLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // Define the time window for rate limiting (1 hour)
    max: 3, // Limit each IP to 3 registration attempts per hour
    message: 'Too many registration attempts, please try again later',// Default message returned when the rate limit is exceeded
    standardHeaders: true,// Include the standard RateLimit HTTP headers in the response
    legacyHeaders: false,// Disable the legacy X-RateLimit-* headers
    handler: (req, res) => {// Custom function that executes when the rate limit is exceeded
        console.warn(// Log a warning in the console showing which IP address exceeded the rate limit
            `[WARN: middleware.js, registrationRateLimiter] Rate limit exceeded for IP: ${req.ip}`
        );
        res.status(429).json({//Respond with a 429 (To many requests) status code and an error message
            success: false, // Indicate that the request was unsuccessful
            message: 'Too many registration attempts from this IP, please try again in an hour',// User-friendly error message
             /*Calculate approximately how many minutes remain 
             until another password reset request can be made*/ 
            retryAfter: Math.ceil((req.rateLimit.resetTime - Date.now()) / 1000 / 60) + ' minutes'
        });
    },
});
/*===============================
PASSWORD VALIDATION MIDDLEWARE
=========================*/
/*Middleware to hash password before registration or password changes
 * Expects req.body.password to be present*/
const hashPassword = async (req, res, next) => {
    try {
        const {password, newPassword} = req.body || {};// Extract the password and newPassword from the request body
        //Conditional rendering for password hashing
        // Hash password for registration/login
        if (password && !newPassword) {
             const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS)// Generate a secure hash of the password using bcrypt
            req.body.password = hashedPassword; // Replace the plain-text password with the hashed password
            console.log('[INFO: middleware.js, hashPassword] Password hashed for registration/login'); // Log a message in the console for debugging purposes
        }
        // Conditional rendering to check if this is a password update request
        // Hash new password for password changes
        if (newPassword) {
            const hashedNewPassword = await bcrypt.hash(newPassword, SALT_ROUNDS);// Generate a secure hash of the new password
            req.body.newPassword = hashedNewPassword;// Replace the plain-text new password with its hash
            console.log('[INFO: hashPassword] New password hashed for update');// Log a message in the console for debugging purposes
        }

        next();// Call the next middleware or route handler
    } catch (error) {
        console.error('[ERROR: middleware.js, hashPassword] Error hashing password:', error.message);// Log an error message in the console for debugging purposes
        return res.status(500).json({ // Return a 500 (Internal Server Error) status code with a message
            message: 'Error processing password' //Message
        });
    }
}
/*Middleware to ensure that the password has a minimum of 
eight characters and at least one special character*/
const checkPassword = (req, res, next) => {
    console.log('[DEBUG: middleware.js checkPassword] Middleware triggered');// Log message in the console for debugging purposes

    // Support both registration (password) and password change (newPassword)
    const pwd = req.body?.password ?? req.body?.newPassword;

    //Conditional rendering to check if password input is provided
    if (typeof pwd !== 'string') {
        console.error('[ERROR: middleware.js, checkPassword]: Password is required');// Log a error message in the console for debugging purposes
        return res.status(400).json({//Return a 400 (Bad Request) status code with a error message
             message: 'Password is required.' //Error Message
            });
    }
    // Regular expression used to validate password strength
    // At least 8 characters, at least one character that is not a letter or digit
    const passwordRegex = /^(?=.*[^A-Za-z0-9]).{8,}$/;

    //Conditional rendering to test the password against the regular expression
    if (!passwordRegex.test(pwd)) {
        console.error('[ERROR: middleware.js, checkPassword] Weak password');//Log an error message in the console for debugging purposes
        return res.status(400).json(// Respond with a 400 (Bad Request) status and an error message
            { message: 'Password must be at least 8 characters long and contain one special character.' }//Error message
        );
    }
    return next();// Call the next middleware or route handler
}

/*Rate limiter middleware to limit password updates*/
const passwordUpdateRateLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 3, // Limit each IP to 3 password updates per hour
    message: 'Too many password update attempts, please try again later',//Counts all password update attempts
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
        console.warn(`[WARN: middleware.js, passwordUpdateRateLimiter] Rate limit exceeded for IP: ${req.ip}`);
        res.status(429).json({//Respond with a 429 (To many requests) status code and an error message
            success: false,// Indicate that the request was unsuccessful
            message: 'Too many password update attempts, please try again in an hour',// User-friendly error message
            retryAfter: Math.ceil(// Calculate how many minutes remain before another login attempt is allowed
                (req.rateLimit.resetTime - Date.now()) / 1000 / 60
            ) + ' minutes'// minutes until reset
        });
    },
});
/*====================================
AGE VALIDATION MIDDLEWARE
========================*/

module.exports = {checkJwtToken, generalRateLimiter, loginRateLimiter, registrationRateLimiter, passwordUpdateRateLimiter, hashPassword, checkPassword, requireAdmin, loadUserRole, requireModerator, isStaff, SALT_ROUNDS}