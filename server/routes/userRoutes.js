/*userRoutes.js
mounted at /users by app.js
- GET: /fetchUsers - fetch all users (admin only)
- GET: /currentUser - fetch the current logged-in user (requires a valid JWT token in the Authorization header)
- GET : /fetchUser/:id - fetch single user (admin only)
- PATCH: /editProfile - update user information (curr ent user only, identified by the JWT)
- PATCH: /editPassword - edit user password (current user only, identified by the JWT)
- DELETE: /deleteUser/:id - delete a userProfile (current user only)
All routes require a valid JWT token in the Authorization header for user authorization, except for the auth/login and auth/register routes which are handled in authRoutes.js and do not require a <Bearer> header for user authorization.
*/
const express = require('express');
const User = require('../models/userSchema');
const { checkJwtToken } = require('./middleware');

const router = express.Router()

/*──────────────────────────── GET ROUTES ─────────────────────────────────────
   GET: READ — Used to fetch information from the database
────────────────────────────────────────────────────────────────────────────────*/
router.get('/me', checkJwtToken, async (req, res) => {
    try {
        const userId = req.user.userId;// Set by generateToken in middleware.js
        const user = await User.findById(userId)

        if (!user) {
            console.error('[ERROR: userRoutes.js /me] : User not found with ID:', userId);//Log an error message in the console for debugging purposes
            return res.status(404).json({ error: 'User not found' }); 
        }

        console.log(`[RESPONSE: userRoutes]`, user);//Log a message in the console for debugging purposes
        return res.status(200).json(user); // Return the full user object (minus password) to the client
    } catch (error) {
        console.error('Error fetching current user:', error);//Log an error message in the console for debugging purposes
        res.status(500).json({success: false, error: 'An error occurred while fetching the current user' });
    }// Send a 500 (Internal Server Error) status code with an error message
})

router.get('/fetchUsers' , checkJwtToken, async (req, res) => {
    try {
        const users = await User.find();
        console.log(`[SUCCESS: userRoutes.js, GET /fetchUsers] Returned ${list.length} users`);
        return res.status(200).json({ success: true, users: list }); 
    } catch (error) {
        console.error('[ERROR: userRoutes.js, GET /] Error fetching users:', error.message);// Log an error message in the console for debugging purposes
        return res.status(500).json({ message: 'Internal Server Error', error: error.message });// Return a 500 (Internal Server Error) status code with a message
    }
})

module.exports = router