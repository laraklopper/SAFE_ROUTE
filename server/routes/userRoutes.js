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
const bcrypt = require('bcrypt');// Import bcrypt to compare/hash passwords
const { checkJwtToken, checkPassword, generalRateLimiter, passwordUpdateRateLimiter, requireAdmin, SALT_ROUNDS } = require('./middleware');
const { toPublicUser } = require('../util/userUtil');

const router = express.Router()

/*──────────────────────────── GET ROUTES ─────────────────────────────────────
   GET: READ — Used to fetch information from the database
────────────────────────────────────────────────────────────────────────────────*/
router.get('/me', checkJwtToken, async (req, res) => {
    try {
        const userId = req.user.id;// Set by signToken in authRoutes.js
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

router.get('/fetchUsers' , checkJwtToken, requireAdmin, async (req, res) => {
    try {
        const users = await User.find().sort({ createdAt: -1 }).exec();// Newest users first (password is excluded by the schema)
        const list = users.map(toPublicUser);// Same shape as the logged-in user
        console.log(`[SUCCESS: userRoutes.js, GET /fetchUsers] Returned ${list.length} users`);
        return res.status(200).json({ success: true, users: list });
    } catch (error) {
        console.error('[ERROR: userRoutes.js, GET /fetchUsers] Error fetching users:', error.message);// Log an error message in the console for debugging purposes
        return res.status(500).json({ success: false, message: 'Internal Server Error' });// Return a 500 (Internal Server Error) status code with a message
    }
})


/*──────────────────────────── PATCH ROUTES ───────────────────────────────────
   PATCH: UPDATE — Used to partially update information in the database
────────────────────────────────────────────────────────────────────────────────*/
// Fields the user may change through /editProfile (dotted paths into the user document).
// role, password, dateOfBirth, reputation etc. can never be changed here
const EDITABLE_FIELDS = [
    'username',
    'fullName.firstName',
    'fullName.lastName',
    'contactDetails.email',
    'contactDetails.contactNumber',
    'address.city',
    'address.province',
];
// Readable labels for duplicate-key (409) errors
const DUPLICATE_LABELS = {
    username: 'Username',
    'contactDetails.email': 'Email address',
    'contactDetails.contactNumber': 'Contact number',
};
// Read a dotted path such as 'address.city' from a nested object
const getPath = (obj, path) => path.split('.').reduce((acc, key) => (acc == null ? undefined : acc[key]), obj);

router.patch('/editProfile', checkJwtToken, async (req,res) => {
    try {
        const userId = req.user.id;// Set by signToken in authRoutes.js
        const body = req.body || {};

        // Consent cannot be withdrawn through this form
        if (body.adminDataConsent !== undefined && body.adminDataConsent !== true) {
            console.error('[ERROR: userRoutes.js, /editProfile] Consent withdrawn');
            return res.status(400).json({ success: false, message: 'You must consent to admin users seeing your details.' });
        }

        const updates = {};// Dotted paths so only the sent nested fields are changed, e.g. { 'address.city': 'Durban' }
        for (const field of EDITABLE_FIELDS) {
            const value = getPath(body, field);
            if (value === undefined || value === null || value === '') continue;// Not sent: leave unchanged
            // Reject non-string values (e.g. { "$gt": "" }) to block operator injection
            if (typeof value !== 'string') {
                console.error(`[ERROR: userRoutes.js, /editProfile] Invalid value for ${field}`);
                return res.status(400).json({ success: false, message: `Invalid value for ${field}` });
            }
            let clean = value.trim();
            if (field === 'contactDetails.email') clean = clean.toLowerCase();
            if (field === 'contactDetails.contactNumber') clean = clean.replace(/\s+/g, '');
            if (clean) updates[field] = clean;
        }

        // Conditional rendering to check that there is something to update
        if (Object.keys(updates).length === 0) {
            console.error('[ERROR: userRoutes.js, /editProfile] No changes sent');
            return res.status(400).json({ success: false, message: 'No changes to save.' });
        }

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { $set: updates },
            { new: true, runValidators: true, context: 'query' }// Return the updated document and apply schema validation
        ).exec();

        // Conditional rendering to check if user exists
        if (!updatedUser) {
            console.error('[ERROR: userRoutes.js, /editProfile] User not found');
            return res.status(404).json({ success: false, message: 'User not found.' });
        }

        console.log(`[SUCCESS: userRoutes.js, /editProfile] Profile updated for user: ${userId}`, Object.keys(updates));
        return res.status(200).json({ success: true, message: 'Profile updated successfully.', user: toPublicUser(updatedUser) });
    } catch (error) {
        // Mongoose schema validation errors -> 400 with readable messages
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map((e) => e.message);
            console.error('[ERROR: userRoutes.js, /editProfile] Validation error:', messages);
            return res.status(400).json({ success: false, message: messages.join('. ') });
        }
        // Duplicate unique field (username, email or contact number) -> 409 Conflict
        if (error.code === 11000) {
            const field = Object.keys(error.keyPattern || error.keyValue || {})[0] || 'field';
            console.error('[ERROR: userRoutes.js, /editProfile] Duplicate field:', field);
            return res.status(409).json({ success: false, message: `${DUPLICATE_LABELS[field] || field} is already in use` });
        }
        console.error('[ERROR: userRoutes.js, /editProfile]', error.message);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
})
// Route to update user password
// body: { currentPassword, newPassword }
router.patch('/editPassword', checkJwtToken, passwordUpdateRateLimiter, checkPassword, async (req, res) => {
    try {
        const userId = req.user.id;// Set by signToken in authRoutes.js
        const { currentPassword, newPassword } = req.body || {};

        if (typeof currentPassword !== 'string' || !currentPassword) {
            console.error('[ERROR: userRoutes.js, /editPassword] Current password missing');
            return res.status(400).json({ success: false, message: 'Current password is required.' });
        }

        const user = await User.findById(userId)
            .select('+password')// Include the password field for comparison
            .exec();// Execute the query
        // Conditional rendering to check if user exists
        if (!user) {
            console.error('[ERROR: userRoutes.js, /editPassword] User not found');
            return res.status(404).json({ success: false, message: 'User not found.' });
        }

        // Verify the current password against the stored bcrypt hash
        const isCurrentValid = await bcrypt.compare(currentPassword, user.password);
        if (!isCurrentValid) {
            console.error('[ERROR: userRoutes.js, /editPassword] Incorrect current password');
            return res.status(400).json({ success: false, message: 'Current password is incorrect.' });
        }
        if (await bcrypt.compare(newPassword, user.password)) {
            return res.status(400).json({ success: false, message: 'New password must be different from the current password.' });
        }

        const hashedPassword = await bcrypt.hash(newPassword, SALT_ROUNDS);
        // updateOne only touches the password, so other fields are not re-validated
        await User.updateOne({ _id: user._id }, { $set: { password: hashedPassword } }).exec();

        console.log(`[INFO: userRoutes.js, /editPassword] Password updated for user: ${userId}`);
        return res.status(200).json({ success: true, message: 'Password changed successfully.' });// Return a success response
    } catch (error) {
        console.error('[ERROR: userRoutes.js, /editPassword]', error.message);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
})

/*──────────────────────────── DELETE ROUTES ──────────────────────────────────
   DELETE: DELETE — Used to remove information from the database
────────────────────────────────────────────────────────────────────────────────*/
router.delete('/deleteUser/:id', generalRateLimiter, checkJwtToken, async (req,res) => {
    try {
       const userId = req.user.id;// Set by signToken in authRoutes.js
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