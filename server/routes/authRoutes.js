//authRoutes.js
/* Load environment variables from a .env
file using the dotenv package*/
require('dotenv').config()
const express = require('express');
const router = express.Router();
const jwt = require('jwt');
const User = require('../models/userSchema');
const { registrationRateLimiter, checkPassword } = require('./middleware');
// Extract environmental variables (with safe fallbacks for local dev)
const rawSecretKey = process.env.JWT_SECRET_KEY;// JWT secret key
const rawExpiration = process.env.JWT_EXPIRATION;// JWT expiration time
const rawAlgorithm = process.env.JWT_ALGORITHM;// JWT algorithm
const secretKey = rawSecretKey || 'secretKey';// Fallback secret key
const expirationTime = rawExpiration || '12h';// Fallback expiration time
const jwtAlgorithm = rawAlgorithm || 'HS256';// Fallback JWT algorithm

//=====CHECK IF ALL THE ENVIRONMENTAL VARIABLES A PRESENT=========
// Conditional rendering to check if the environmental variables are missing
if (!rawSecretKey) {
    console.warn("[WARNING: userRoute.js]: JWT_SECRET_KEY not set. Using fallback key.");// Log a warning message in the console for debugging purposes
}
// Conditional rendering to check if the environmental variables are missing
else if (!rawExpiration) {
    console.warn('[WARNING: userRoute.js] Missing exiration time, using fallback time')// Log a warning message in the console for debugging purposes
}
// Conditional rendering to check if the environmental variables are missing
else if (!rawAlgorithm) {
    console.warn('[WARNING: userRoute.js] Missing jwt algorithm, using fallback algorithm.'); // Log a warning message in the console for debugging purposes
}

// Sign a JWT carrying the user's id and current admin status
const signToken = (user) => jwt.sign(
    {
        id: user._id,// Set the user id in the token payload
        isAdmin: user.admin === true,// Store the user's admin status in the token payload
    },
    secretKey,// Use the secret key to sign the token
    {
        expiresIn: expirationTime,// Set the token expiration time
        algorithm: jwtAlgorithm// Set the JWT algorithm
    }
);
router.post('/login', async (req, res) => {
    try {
        const {username, password} = req.body || {};

       // Conditional rendering to check that both email and password are present
        if (!username || !password) {
            console.error('[ERROR: authRoutes.js, /login] username and password are required');// Log an error message in the console for debugging purposes
            return res.status(400).json({ message: 'username and password are required' });// Send a 400 (Bad Request) status code with a  JSON message
        }

        // Reject non-string values (e.g. { "$gt": "" }) so req.body cannot be used to inject Mongo query operators
        if (typeof username !== 'string' || typeof password !== 'string') {
            console.error('[ERROR: authRoutes.js, /login] username and password must be strings');// Log an error message in the console for debugging purposes
            return res.status(400).json({ message: 'username and password are required' });// Send a 400 (Bad Request) status code with a  JSON message
        }

        //Find the user by username and include the password field
        const user = await User.findOne({ username: username.trim() })
            .select('+password')//Include the password
            .exec();//Execute the query

        // Conditional rendering to check if user exists
        // Use the same status/message as an incorrect password so usernames cannot be enumerated
        if (!user) {
            console.error('[ERROR: authRoutes.js, /login] User not found');// Log an error message in the console for debugging purposes
            return res.status(401).json({// Send a 401 (Unauthorized) status code with a JSON message
                 message: 'Invalid credentials' //JSON message
                });
        }

        /*/ Compare the submitted password against the stored bcrypt hash(usePlaintext for development)
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            console.error('[ERROR: authRoutes.js, /login] Incorrect password'); // Log the error
            return res.status(401).json({// Return a 401 Unauthorized response
                message: 'Invalid credentials' //JSON message
            });
        }*/
          //PLAINTEXT COMPARISON
          if (password !== user.password) {
            console.error('[ERROR: authRoutes.js, /login] Incorrect password');
            return res.status(401).json({ message: 'Invalid credentials' });
          }
         
     

    } catch (error) {
        
    }
})

router.post('/register', registrationRateLimiter, checkPassword,async (req, res) => {
    try {
        const {
            username,
            fullName = {},
            contactDetails ={},
            dateOfBirth,
            address = {},
            password,
            adminDataConsent 
        } = req.body()

           const { firstName, lastName } = fullName || {};// Exract the firstName and lastName from fullName
        const { email, contactNumber } = contactDetails || {};
const {city, province} = address = {}
        // Conditional rendering to check for required fields
        const missingFields = [];// Create an empty array to store the names of any required fields that are missing
             if (!username) missingFields.push('Username');
        if (!firstName) missingFields.push('First Name');
        if (!lastName) missingFields.push('Last Name');
        if (!dateOfBirth) missingFields.push('Date of Birth'); 
        if (!email) missingFields.push('Email');
        if (!contactNumber) missingFields.push('contactNumber');
        if (!city) missingFields.push('city');
        if (!province) missingFields.push('Province');
        if (!password) missingFields.push('Password');
        if (!adminDataConsent) missingFields.push('adminDataConsent')


         // Conditional rendering to check for missing fields
        if (missingFields.length > 0) {
            console.error(`[ERROR: authRoutes.js, /register] Missing required fields: ${missingFields.join(', ')}`);
            return res.status(400).json(// Send a 400 (Bad Request) status code with a  JSON message
                { message: `All required fields must be provided. Missing: ${missingFields.join(', ')}` });
        }
        // PLAINTEXT PASSWORD (development purposes)

        const newUser = new User({
            username,
            fullName : {firstName, lastName},
            contactDetails : {email, contactNumber},
            dateOfBirth,
            address : {city, province},
            password,
            adminDataConsent 
        })

        const savedUser = await newUser.save();// Save the new user to the database
        console.log('[INFO: authRoutes.js, /register] New user saved:', savedUser._id);

        const token = signToken(savedUser);// Generate JWT Token
         return res.status(201).json({// Send a 201 (Created) status code with the JWT token and user details
            token,
            userId: savedUser._id,
            fullName: savedUser.fullName,
        });
    } catch (error) {
        // error
    }
})

module.exports = router;