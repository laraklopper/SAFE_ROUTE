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
const { checkJwtToken, checkPassword, generalRateLimiter } = require('./middleware');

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


/*──────────────────────────── PATCH ROUTES ───────────────────────────────────
   PATCH: UPDATE — Used to partially update information in the database
────────────────────────────────────────────────────────────────────────────────*/
router.patch('/editProfile', async (req,res) => {
    try {
       const userId = req.user.userId; 
       const body = req.body || {};

       const updates = {};// Dotted paths so only the sent nested fields are changed, e.g. { 'address.city': 'Durban' }
        // Conditional rendering to check that there is something to update
       if (Object.keys(updates).length === 0) {
            console.error('[ERROR: userRoutes.js, /editProfile] No changes sent');
            return res.status(400).json({ success: false, message: 'No changes to save.' });
        }
const updatedUser = await User.findByIdAndUpdate(
            userId,
            {$set: updates}
)
             // Conditional rendering to check if user exists
        if (!updatedUser) {
            console.error('[ERROR: userRoutes.js, /editProfile] User not found');
            return res.status(404).json({ success: false, message: 'User not found.' });
        }

        console.log(`[SUCCESS: userRoutes.js, /editProfile] Profile updated for user: ${userId}`, Object.keys(updates));
        return res.status(200).json({ success: true, message: 'Profile updated successfully.', user: updatedUser });
    } catch (error) {
        console.error('[ERROR: userRoutes.js, /editProfile]', error.message);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
})
// Route to update user password
router.patch('/editPassword', checkJwtToken, checkPassword, async (req, res) => {
    try {
         const { currentPassword, newPassword } = req.body || {};
         const user = await User.findById(userId)
                .select('+password')// Include the password field for comparison
                .exec();// Execute the query
                // Conditional rendering to check if user exists
            if (!user) {
                console.error('[ERROR: userRoutes.js, /editPassword] User not found');
                return res.status(404).json({ message: 'User not found.' });
            }
            user.password = newPassword;
            await user.save();// Save the updated user

            console.log(`[INFO: userRoutes.js, /editPassword] Password updated for user: ${userId}`);
            return res.status(200).json({ message: 'Password changed successfully.' });// Return a success response

    } catch (error) {
        console.error('[ERROR: userRoutes.js, /editPassword]', error.message);
            res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
})

/*──────────────────────────── DELETE ROUTES ──────────────────────────────────
   DELETE: DELETE — Used to remove information from the database
────────────────────────────────────────────────────────────────────────────────*/
router.delete('/deleteUser/:id', generalRateLimiter, checkJwtToken, async (req,res) => {
    try {
       const userId = req.user.userId;// Set by generateToken in middleware.js
                // Conditional rendering to make sure users can only delete their own profile
        if (req.params.id !== String(userId)) {
            console.error(`[ERROR: userRoutes.js, DELETE /deleteUser] User ${userId} tried to delete user ${req.params.id}`);
            return res.status(403).json({ success: false, message: 'You can only delete your own profile.' });
        }
        const deletedUser = await User.findByIdAndDelete(userId);
         if (!deletedUser) {
            console.error('[ERROR: userRoutes.js, DELETE /deleteUser] User not found');
            return res.status(404).json({ success: false, message: 'User not found.' });
        }

        console.log(`[SUCCESS: userRoutes.js, DELETE /deleteUser] Profile deleted for user: ${userId}`);
        return res.status(200).json({ success: true, message: 'Profile deleted successfully.' });
    } catch (error) {
        console.error('[ERROR: userRoutes.js, DELETE /deleteUser]', error.message);
        return res.status(500).json({ success: false, message: 'Error deleting profile.' });
    }
})
module.exports = router