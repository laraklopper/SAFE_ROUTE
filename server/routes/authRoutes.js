//authRoutes.js
/* Load environment variables from a .env
file using the dotenv package*/
require('dotenv').config()
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');// Import the JSON Web Token (JWT) library
const bcrypt = require('bcrypt');// Import bcrypt to compare hashed passwords
const User = require('../models/userSchema');
const { ADMIN_MIN_AGE, ADMIN_MIN_ACCOUNT_AGE_MS, ROLE_REOFFER_MS } = require('../util/userUtil');

const ELEVATED_ROLES = ['moderator', 'admin'];// Roles offered to eligible commuters
const {
    registrationRateLimiter,
    loginRateLimiter,
    checkPassword,
    hashPassword,
    checkJwtToken
} = require('./middleware');
// Extract environmental variables (with safe fallbacks for local dev)
const rawSecretKey = process.env.JWT_SECRET_KEY;// JWT secret key
const rawExpiration = process.env.JWT_EXPIRATION;// JWT expiration time
const rawAlgorithm = process.env.JWT_ALGORITHM;// JWT algorithm
const secretKey = rawSecretKey || 'secretKey';// Fallback secret key
const expirationTime = rawExpiration || '12h';// Fallback expiration time
const jwtAlgorithm = rawAlgorithm || 'HS256';// Fallback JWT algorithm

//=====CHECK IF ALL THE ENVIRONMENTAL VARIABLES A PRESENT=========
// Each check is independent so every missing variable gets reported
if (!rawSecretKey) {
    console.warn("[WARNING: authRoutes.js]: JWT_SECRET_KEY not set. Using fallback key.");
}
if (!rawExpiration) {
    console.warn('[WARNING: authRoutes.js] Missing expiration time, using fallback time');
}
if (!rawAlgorithm) {
    console.warn('[WARNING: authRoutes.js] Missing jwt algorithm, using fallback algorithm.');
}

// Sign a JWT carrying the user's id and role
const signToken = (user) => jwt.sign(
    {
        id: user._id,// Set the user id in the token payload
        role: user.role,// Store the user's role in the token payload
        isAdmin: user.role === 'admin',// Convenience flag for admin checks
    },
    secretKey,// Use the secret key to sign the token
    {
        expiresIn: expirationTime,// Set the token expiration time
        algorithm: jwtAlgorithm// Set the JWT algorithm
    }
);

// Shape the user data sent back to the client (never includes the password)
const toPublicUser = (user) => ({
    id: user._id,
    username: user.username,
    fullName: user.fullName,
    contactDetails: user.contactDetails,
    address: user.address,
    dateOfBirth: user.dateOfBirth,
    role: user.role,
    roleOfferStatus: user.roleOfferStatus || 'pending',
    roleOfferAvailable: isRoleOfferAvailable(user),// Show the moderator/admin offer notification
    reputation: user.reputation,
    createdAt: user.createdAt,
});

// Age in full years from a Date (null if invalid)
const calculateAge = (dob) => {
    const date = dob instanceof Date ? dob : new Date(dob);
    if (Number.isNaN(date.getTime())) return null;
    const today = new Date();
    let age = today.getFullYear() - date.getFullYear();
    const m = today.getMonth() - date.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < date.getDate())) age--;
    return age;
};

/* Reason the user cannot receive the moderator/admin offer right now,
or null if the offer is available. Used by /setRole, /decline and toPublicUser */
const roleOfferBlockReason = (user) => {
    if (user.role !== 'commuter') return 'You already have an elevated role';
    const age = calculateAge(user.dateOfBirth);
    if (age === null || age < ADMIN_MIN_AGE) return `You must be at least ${ADMIN_MIN_AGE} years old to become a moderator or admin`;
    const createdAt = user.createdAt ? new Date(user.createdAt).getTime() : NaN;
    if (Number.isNaN(createdAt) || Date.now() - createdAt < ADMIN_MIN_ACCOUNT_AGE_MS) {
        return 'Your account is too new to become a moderator or admin. Please try again later';
    }
    const status = user.roleOfferStatus || 'pending';
    if (status === 'declined' || status === 'cleared') {
        const respondedAt = user.roleOfferRespondedAt ? new Date(user.roleOfferRespondedAt).getTime() : 0;
        if (Date.now() - respondedAt < ROLE_REOFFER_MS) return 'The moderator/admin offer is not available yet';
    }
    return null;
};
const isRoleOfferAvailable = (user) => roleOfferBlockReason(user) === null;

// Send a fresh token (role in the payload matches the database) and the public user
const sendUserWithToken = (res, user, message) => res.status(200).json({
    message,
    token: signToken(user),
    user: toPublicUser(user),
});

/*=============================
LOGIN
POST /auth/login
=============================*/
router.post('/login', loginRateLimiter, async (req, res) => {
    try {
        const {username, password} = req.body || {};

        // Reject non-string values (e.g. { "$gt": "" }) so req.body cannot be used to inject Mongo query operators
        if (typeof username !== 'string' || typeof password !== 'string' || !username.trim() || !password) {
            console.error('[ERROR: authRoutes.js, /login] username and password are required');
            return res.status(400).json({ message: 'Username and password are required' });
        }

        //Find the user by username and include the password field
        const user = await User.findOne({ username: username.trim() })
            .select('+password')//Include the password
            .exec();//Execute the query

        // Use the same status/message for unknown user and wrong password so usernames cannot be enumerated
        if (!user) {
            console.error('[ERROR: authRoutes.js, /login] User not found');
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Compare the submitted password against the stored bcrypt hash
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            console.error('[ERROR: authRoutes.js, /login] Incorrect password');
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const token = signToken(user);// Generate JWT Token
        console.log('[SUCCESS: authRoutes.js, /login] User logged in:', user._id);
        return res.status(200).json({// Send a 200 (OK) status code with the token and user details
            token,
            user: toPublicUser(user),
        });
    } catch (error) {
        console.error('[ERROR: authRoutes.js, /login] Login failed:', error);
        return res.status(500).json({ message: 'Login failed. Please try again later.' });
    }
})

/*=============================
REGISTER
POST /auth/register
=============================*/
router.post('/register', registrationRateLimiter, checkPassword, async (req, res, next) => {
    try {
        const {
            username,
            fullName,
            contactDetails,
            dateOfBirth,
            address,
            password,
            adminDataConsent
        } = req.body || {};

        const { firstName, lastName } = fullName || {};// Extract the firstName and lastName from fullName
        const { email, contactNumber } = contactDetails || {};// Extract the email and contactNumber from contactDetails
        const { city, province } = address || {};// Extract the city and province from address

        // Conditional rendering to check for required fields
        const missingFields = [];// Create an empty array to store the names of any required fields that are missing
        if (!username) missingFields.push('Username');
        if (!firstName) missingFields.push('First Name');
        if (!lastName) missingFields.push('Last Name');
        if (!dateOfBirth) missingFields.push('Date of Birth');
        if (!email) missingFields.push('Email');
        if (!contactNumber) missingFields.push('Contact Number');
        if (!city) missingFields.push('City/Town');
        if (!province) missingFields.push('Province');
        if (!password) missingFields.push('Password');
        if (adminDataConsent !== true) missingFields.push('Consent');

        if (missingFields.length > 0) {
            console.error(`[ERROR: authRoutes.js, /register] Missing required fields: ${missingFields.join(', ')}`);
            return res.status(400).json(
                { message: `All required fields must be provided. Missing: ${missingFields.join(', ')}` });
        }

        // Reject non-string values so they cannot be used for Mongo query injection in the duplicate check
        const stringFields = [username, firstName, lastName, email, contactNumber, city, province, dateOfBirth];
        if (stringFields.some((v) => typeof v !== 'string')) {
            return res.status(400).json({ message: 'Invalid field values' });
        }

        req.cleanUser = {
            username: username.trim(),
            fullName: { firstName, lastName },
            contactDetails: { email: email.trim().toLowerCase(), contactNumber: contactNumber.trim() },
            dateOfBirth,
            address: { city, province },
            adminDataConsent,
            // Every new user starts as a commuter; role is never taken from the request
            role: 'commuter',
            roleOfferStatus: 'pending',
        };
        return next();// Continue to password hashing + save
    } catch (error) {
        console.error('[ERROR: authRoutes.js, /register] Validation failed:', error);
        return res.status(500).json({ message: 'Registration failed. Please try again later.' });
    }
}, hashPassword, async (req, res) => {
    try {
        const newUser = new User({ ...req.cleanUser, password: req.body.password });// password is now a bcrypt hash

        const savedUser = await newUser.save();// Save the new user to the database
        console.log('[INFO: authRoutes.js, /register] New user saved:', savedUser._id);

        const token = signToken(savedUser);// Generate JWT Token
        return res.status(201).json({// Send a 201 (Created) status code with the JWT token and user details
            token,
            user: toPublicUser(savedUser),
        });
    } catch (error) {
        // Mongoose schema validation errors -> 400 with the first readable message
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map((e) => e.message);
            console.error('[ERROR: authRoutes.js, /register] Validation error:', messages);
            return res.status(400).json({ message: messages.join('. ') });
        }
        // Duplicate unique field (username, email or contact number) -> 409 Conflict
        if (error.code === 11000) {
            const field = Object.keys(error.keyPattern || error.keyValue || {})[0] || 'field';
            const labels = {
                username: 'Username',
                'contactDetails.email': 'Email address',
                'contactDetails.contactNumber': 'Contact number',
            };
            console.error('[ERROR: authRoutes.js, /register] Duplicate field:', field);
            return res.status(409).json({ message: `${labels[field] || field} is already registered` });
        }
        // Invalid date string etc.
        if (error.name === 'CastError') {
            return res.status(400).json({ message: `Invalid value for ${error.path}` });
        }
        console.error('[ERROR: authRoutes.js, /register] Registration failed:', error);
        return res.status(500).json({ message: 'Registration failed. Please try again later.' });
    }
})

/*=============================
CURRENT USER
GET /auth/me  (restores a session from a stored token)
=============================*/
router.get('/me', checkJwtToken, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).exec();
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        return res.status(200).json({ user: toPublicUser(user) });
    } catch (error) {
        console.error('[ERROR: authRoutes.js, /me] Failed to fetch user:', error);
        return res.status(500).json({ message: 'Unable to fetch user' });
    }
})

/*=============================
ACCEPT THE MODERATOR/ADMIN OFFER
PATCH /auth/setRole  body: { role: 'moderator' | 'admin' }
- Only commuters with an available offer (age, account age, not
  declined/cleared within ROLE_REOFFER_MS) can upgrade
=============================*/
router.patch('/setRole', checkJwtToken, async (req, res) => {
    try {
        const { role } = req.body || {};
        const cleanRole = typeof role === 'string' ? role.trim().toLowerCase() : '';

        if (!ELEVATED_ROLES.includes(cleanRole)) {
            console.error('[ERROR: authRoutes.js, /setRole] Invalid role:', role);
            return res.status(400).json({ message: 'Please select moderator or admin' });
        }

        const user = await User.findById(req.user.id).exec();
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const blockReason = roleOfferBlockReason(user);
        if (blockReason) {
            console.error('[ERROR: authRoutes.js, /setRole] Offer unavailable:', user._id, blockReason);
            return res.status(403).json({ message: blockReason });
        }

        /* Conditional update so two simultaneous requests cannot both
        upgrade the user (only the first one still matches role: 'commuter')*/
        const updatedUser = await User.findOneAndUpdate(
            { _id: user._id, role: 'commuter' },
            { $set: { role: cleanRole, roleOfferStatus: 'accepted', roleOfferRespondedAt: new Date() } },
            { new: true, runValidators: true }
        ).exec();

        if (!updatedUser) {
            return res.status(409).json({ message: 'Your role has already been changed' });
        }

        console.log(`[SUCCESS: authRoutes.js, /setRole] User ${updatedUser._id} registered as ${cleanRole}`);
        return sendUserWithToken(res, updatedUser, `Registered as ${cleanRole}`);
    } catch (error) {
        console.error('[ERROR: authRoutes.js, /setRole] Failed to set role:', error);
        return res.status(500).json({ message: 'Unable to set user role. Please try again later.' });
    }
})

/*=============================
DECLINE THE MODERATOR/ADMIN OFFER
PATCH /auth/decline
- The offer is shown again after ROLE_REOFFER_MS
=============================*/
router.patch('/decline', checkJwtToken, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).exec();
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const blockReason = roleOfferBlockReason(user);
        if (blockReason) {
            console.error('[ERROR: authRoutes.js, /decline] Offer unavailable:', user._id, blockReason);
            return res.status(409).json({ message: 'There is no moderator/admin offer to decline' });
        }

        const updatedUser = await User.findOneAndUpdate(
            { _id: user._id, role: 'commuter' },
            { $set: { roleOfferStatus: 'declined', roleOfferRespondedAt: new Date() } },
            { new: true, runValidators: true }
        ).exec();

        if (!updatedUser) {
            return res.status(409).json({ message: 'Your role has already been changed' });
        }

        console.log(`[SUCCESS: authRoutes.js, /decline] User ${updatedUser._id} declined the role offer`);
        return sendUserWithToken(res, updatedUser, 'Offer declined');
    } catch (error) {
        console.error('[ERROR: authRoutes.js, /decline] Failed to decline offer:', error);
        return res.status(500).json({ message: 'Unable to decline the offer. Please try again later.' });
    }
})

/*=============================
REMOVE MODERATOR/ADMIN STATUS
PATCH /auth/clearAdmin
- Sets the logged-in user back to commuter
- The offer is shown again after ROLE_REOFFER_MS
=============================*/
router.patch('/clearAdmin', checkJwtToken, async (req, res) => {
    try {
        const updatedUser = await User.findOneAndUpdate(
            { _id: req.user.id, role: { $in: ELEVATED_ROLES } },
            { $set: { role: 'commuter', roleOfferStatus: 'cleared', roleOfferRespondedAt: new Date() } },
            { new: true, runValidators: true }
        ).exec();

        if (!updatedUser) {
            const exists = await User.exists({ _id: req.user.id });
            return exists
                ? res.status(409).json({ message: 'You are not a moderator or admin' })
                : res.status(404).json({ message: 'User not found' });
        }

        console.log(`[SUCCESS: authRoutes.js, /clearAdmin] User ${updatedUser._id} cleared their elevated role`);
        return sendUserWithToken(res, updatedUser, 'Moderator/admin status removed');
    } catch (error) {
        console.error('[ERROR: authRoutes.js, /clearAdmin] Failed to clear role:', error);
        return res.status(500).json({ message: 'Unable to remove your status. Please try again later.' });
    }
})

module.exports = router;
