/*alertRoutes.js
mounted at /alerts by app.js
GET - /alerts/fetchIncidents - fetch verified incidents (?live=true for only not-expired incidents)
GET - /alerts/fetchIncidents/:id - fetch a single incident
GET - /alerts/fetchPending - fetch pending unverified incidents (MODERATOR/ADMIN)
POST - /alerts/addIncident - add new incident/alert
PATCH - /alerts/verify/:id - MODERATOR/ADMIN VERIFICATION (set verification status)
PATCH - /alerts/updateAlert/:id - MODERATOR/ADMIN edit an incident's details (only the fields sent are changed)
PATCH - /alerts/confirm/:id - Confirm a verified alert (once per user, not your own alert).
PATCH - /alerts/unconfirm/:id - Remove your own confirmation from an alert.
DELETE - /alerts/delete/:id - delete an incident(alert) (MODERATOR/ADMIN)
*/
const express = require('express');
const Alert = require('../models/alertSchema');
const { checkJwtToken, generalRateLimiter, loadUserRole, requireModerator, isStaff } = require('./middleware');
const { CATEGORIES, ALERT_STATUSES } = require('../util/alertUtil');
const { PROVINCES } = require('../util/userUtil');

const router = express.Router()

// Check that a route :id is a valid MongoDB ObjectId (24 hex characters)
const isValidId = (id) => typeof id === 'string' && /^[a-f\d]{24}$/i.test(id);
// Only the reporter's username is needed for toPublicJSON
const REPORTER_FIELDS = 'username';
// Statuses a moderator/admin can set through /verify/:id
const REVIEW_STATUSES = ALERT_STATUSES.filter((s) => s !== 'pending');

/*──────────────────────────── GET ROUTES ─────────────────────────────────────
   GET: READ — Used to fetch information from the database
────────────────────────────────────────────────────────────────────────────────*/
// Route to fetch all verified incidents (any logged-in user)
// Add ?live=true to only return incidents that have not expired yet
router.get('/fetchIncidents', checkJwtToken, loadUserRole, async (req, res) => {
    try {
        const filter = { 'verification.status': 'verified' };
        if (req.query.live === 'true') filter.expiryDate = { $gt: new Date() };
        const alerts = await Alert.find(filter)
            .sort({ alertDate: -1 })// Most recent incidents first
            .populate('reportedBy', REPORTER_FIELDS)
            .exec();
        const list = alerts.map((a) => a.toPublicJSON(req.user));
        console.log(`[SUCCESS: alertRoutes.js, GET /fetchIncidents] Returned ${list.length} incidents`);
        return res.status(200).json({ success: true, alerts: list });
    } catch (error) {
        console.error('[ERROR: alertRoutes.js, GET /fetchIncidents]', error.message);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
})

// Route to fetch pending (unverified) incidents (moderator/admin only)
router.get('/fetchPending', checkJwtToken, loadUserRole, requireModerator, async (req, res) => {
    try {
        const alerts = await Alert.find({ 'verification.status': 'pending' })
            .sort({ alertDate: -1 })
            .populate('reportedBy', REPORTER_FIELDS)
            .exec();
        const list = alerts.map((a) => a.toPublicJSON(req.user));
        console.log(`[SUCCESS: alertRoutes.js, GET /fetchPending] Returned ${list.length} pending incidents`);
        return res.status(200).json({ success: true, alerts: list });
    } catch (error) {
        console.error('[ERROR: alertRoutes.js, GET /fetchPending]', error.message);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
})

// Route to fetch a single incident. Unverified incidents are only visible to moderators/admins and the reporter
router.get('/fetchIncidents/:id', checkJwtToken, loadUserRole, async (req, res) => {
    try {
        const { id } = req.params;
        if (!isValidId(id)) {
            return res.status(400).json({ success: false, message: 'Invalid incident id.' });
        }
        const alert = await Alert.findById(id).populate('reportedBy', REPORTER_FIELDS).exec();
        const isOwner = alert && String(alert.reportedBy?._id ?? alert.reportedBy) === String(req.user.id);
        // Respond with 404 (not 403) for hidden incidents so their existence is not revealed
        if (!alert || (alert.verification?.status !== 'verified' && !isStaff(req.user) && !isOwner)) {
            console.error('[ERROR: alertRoutes.js, GET /fetchIncidents/:id] Incident not found:', id);
            return res.status(404).json({ success: false, message: 'Incident not found.' });
        }
        return res.status(200).json({ success: true, alert: alert.toPublicJSON(req.user) });
    } catch (error) {
        console.error('[ERROR: alertRoutes.js, GET /fetchIncidents/:id]', error.message);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
})

/*──────────────────────────── POST ROUTES ─────────────────────────────────────
   POST: CREATE — Used to submit new information to the database
────────────────────────────────────────────────────────────────────────────────*/
// Route to add a new incident/alert (any logged-in user)
// body: { anonymous, category, description, date (YYYY-MM-DD), latitude, longitude, address: { city, province } }
router.post('/addIncident', generalRateLimiter, checkJwtToken, async (req, res) => {
    try {
        const userId = req.user.id;// Set by signToken in authRoutes.js
        const { anonymous, category, description, date, latitude, longitude, address } = req.body || {};
        const { city, province } = address || {};

        // Reject non-string values (e.g. { "$gt": "" }) to block operator injection
        for (const [field, value] of Object.entries({ category, description, date, city, province })) {
            if (typeof value !== 'string' || !value.trim()) {
                console.error(`[ERROR: alertRoutes.js, POST /addIncident] Missing or invalid ${field}`);
                return res.status(400).json({ success: false, message: `A valid ${field} is required.` });
            }
        }

        // Category and province must be one of the allowed values
        if (!CATEGORIES.includes(category.trim())) {
            console.error('[ERROR: alertRoutes.js, POST /addIncident] Invalid category:', category);
            return res.status(400).json({ success: false, message: 'Invalid incident category.' });
        }
        if (!PROVINCES.includes(province.trim())) {
            console.error('[ERROR: alertRoutes.js, POST /addIncident] Invalid province:', province);
            return res.status(400).json({ success: false, message: 'Invalid province.' });
        }

        // Coordinates may arrive as strings from the form inputs
        const lat = Number(latitude);
        const lng = Number(longitude);
        if (latitude === '' || longitude === '' || !Number.isFinite(lat) || !Number.isFinite(lng)
            || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
            console.error('[ERROR: alertRoutes.js, POST /addIncident] Invalid coordinates');
            return res.status(400).json({ success: false, message: 'Latitude must be between -90 and 90 and longitude between -180 and 180.' });
        }

        // Date the incident happened (YYYY-MM-DD from the date input)
        const alertDate = new Date(date);
        if (Number.isNaN(alertDate.getTime())) {
            console.error('[ERROR: alertRoutes.js, POST /addIncident] Invalid date:', date);
            return res.status(400).json({ success: false, message: 'Invalid incident date.' });
        }

        const newAlert = new Alert({
            reportedBy: userId,
            isAnonymous: anonymous === true,
            category: category.trim(),
            description: description.trim(),
            alertDate,
            location: { type: 'Point', coordinates: [lng, lat] },// GeoJSON is [longitude, latitude]
            address: { city: city.trim(), province: province.trim() },
        });
        const savedAlert = await newAlert.save();// Runs schema validation (max length, future date, etc.)

        console.log(`[SUCCESS: alertRoutes.js, POST /addIncident] Alert ${savedAlert._id} added by user: ${userId}`);
        return res.status(201).json({// 201 (Created)
            success: true,
            message: 'Incident reported. It will appear once a moderator has verified it.',
            alert: savedAlert,
        });
    } catch (error) {
        // Mongoose schema validation errors -> 400 with readable messages
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map((e) => e.message);
            console.error('[ERROR: alertRoutes.js, POST /addIncident] Validation error:', messages);
            return res.status(400).json({ success: false, message: messages.join('. ') });
        }
        console.error('[ERROR: alertRoutes.js, POST /addIncident]', error.message);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
})

/*──────────────────────────── PATCH ROUTES ───────────────────────────────────
   PATCH: UPDATE — Used to partially update information in the database
────────────────────────────────────────────────────────────────────────────────*/
// Route for a moderator/admin to review an incident
// body: { status } — one of REVIEW_STATUSES (defaults to 'verified')
router.patch('/verify/:id', generalRateLimiter, checkJwtToken, loadUserRole, requireModerator, async (req, res) => {
    try {
        const { id } = req.params;
        if (!isValidId(id)) {
            return res.status(400).json({ success: false, message: 'Invalid incident id.' });
        }
        const status = req.body?.status ?? 'verified';
        if (!REVIEW_STATUSES.includes(status)) {
            console.error('[ERROR: alertRoutes.js, PATCH /verify] Invalid status:', status);
            return res.status(400).json({ success: false, message: `Status must be one of: ${REVIEW_STATUSES.join(', ')}.` });
        }

        const now = new Date();
        const updates = {
            'verification.status': status,
            'verification.verifiedBy': req.user.id,
            'verification.date': now,
        };
        // Verified alerts stay on the live feed for 7 days counted from verification
        // (resolved/dismissed alerts are not on the live feed, so their expiry is left as is)
        if (status === 'verified') updates.expiryDate = Alert.liveUntil(now);

        const updatedAlert = await Alert.findByIdAndUpdate(
            id,
            { $set: updates },
            { returnDocument: 'after', runValidators: true }// Return the updated document
        ).populate('reportedBy', REPORTER_FIELDS).exec();

        if (!updatedAlert) {
            console.error('[ERROR: alertRoutes.js, PATCH /verify] Incident not found:', id);
            return res.status(404).json({ success: false, message: 'Incident not found.' });
        }
        console.log(`[SUCCESS: alertRoutes.js, PATCH /verify] Alert ${id} set to '${status}' by user: ${req.user.id}`);
        return res.status(200).json({
            success: true,
            message: `Incident marked as ${status}.`,
            alert: updatedAlert.toPublicJSON(req.user),
        });
    } catch (error) {
        console.error('[ERROR: alertRoutes.js, PATCH /verify]', error.message);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
})

// Route for a moderator/admin to edit an incident's details (only the fields sent are changed)
// body: { anonymous, category, description, date (YYYY-MM-DD), latitude, longitude, address: { city, province } }
router.patch('/updateAlert/:id', generalRateLimiter, checkJwtToken, loadUserRole, requireModerator, async (req, res) => {
    try {
        const { id } = req.params;
        if (!isValidId(id)) {
            return res.status(400).json({ success: false, message: 'Invalid incident id.' });
        }
        const { anonymous, category, description, date, latitude, longitude, address } = req.body || {};
        const { city, province } = address || {};
        const fail = (message) => {
            console.error('[ERROR: alertRoutes.js, PATCH /updateAlert]', message);
            return res.status(400).json({ success: false, message });
        };

        // Fields left out (undefined) are not changed. Reject non-strings to block operator injection
        for (const [field, value] of Object.entries({ category, description, date, city, province })) {
            if (value !== undefined && (typeof value !== 'string' || !value.trim())) {
                return fail(`A valid ${field} is required.`);
            }
        }
        if (anonymous !== undefined && typeof anonymous !== 'boolean') {
            return fail('Anonymous must be true or false.');
        }

        const alert = await Alert.findById(id).exec();
        if (!alert) {
            console.error('[ERROR: alertRoutes.js, PATCH /updateAlert] Incident not found:', id);
            return res.status(404).json({ success: false, message: 'Incident not found.' });
        }

        if (anonymous !== undefined) alert.isAnonymous = anonymous;
        if (category !== undefined) {
            if (!CATEGORIES.includes(category.trim())) return fail('Invalid incident category.');
            alert.category = category.trim();
        }
        if (description !== undefined) alert.description = description.trim();
        if (date !== undefined) {
            const alertDate = new Date(date);
            if (Number.isNaN(alertDate.getTime())) return fail('Invalid incident date.');
            alert.alertDate = alertDate;
        }
        if (city !== undefined) alert.address.city = city.trim();
        if (province !== undefined) {
            if (!PROVINCES.includes(province.trim())) return fail('Invalid province.');
            alert.address.province = province.trim();
        }

        // Coordinates must be updated together; they may arrive as strings from the form inputs
        const hasLat = latitude !== undefined && latitude !== '';
        const hasLng = longitude !== undefined && longitude !== '';
        if (hasLat || hasLng) {
            const lat = Number(latitude);
            const lng = Number(longitude);
            if (!hasLat || !hasLng || !Number.isFinite(lat) || !Number.isFinite(lng)
                || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
                return fail('Latitude must be between -90 and 90 and longitude between -180 and 180.');
            }
            const [currentLng, currentLat] = alert.location?.coordinates || [];
            if (lng !== currentLng || lat !== currentLat) {// Only replace when the point actually changed
                alert.location = { type: 'Point', coordinates: [lng, lat] };// GeoJSON is [longitude, latitude]
            }
        }

        if (!alert.isModified()) {
            return fail('No changes to update.');
        }
        const savedAlert = await alert.save();// Runs schema validation (max length, future date, etc.)
        await savedAlert.populate('reportedBy', REPORTER_FIELDS);

        console.log(`[SUCCESS: alertRoutes.js, PATCH /updateAlert] Alert ${id} updated by user: ${req.user.id}`);
        return res.status(200).json({
            success: true,
            message: 'Incident updated.',
            alert: savedAlert.toPublicJSON(req.user),
        });
    } catch (error) {
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map((e) => e.message);
            console.error('[ERROR: alertRoutes.js, PATCH /updateAlert] Validation error:', messages);
            return res.status(400).json({ success: false, message: messages.join('. ') });
        }
        console.error('[ERROR: alertRoutes.js, PATCH /updateAlert]', error.message);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
})

// Route to confirm a verified incident (once per user, not your own incident)
router.patch('/confirm/:id', generalRateLimiter, checkJwtToken, loadUserRole, async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;
        if (!isValidId(id)) {
            return res.status(400).json({ success: false, message: 'Invalid incident id.' });
        }

        // Single atomic update so two quick clicks cannot confirm twice
        const updatedAlert = await Alert.findOneAndUpdate(
            {
                _id: id,
                'verification.status': 'verified',
                reportedBy: { $ne: userId },
                confirmedBy: { $ne: userId },
            },
            { $addToSet: { confirmedBy: userId }, $inc: { confirmationCount: 1 } },
            { returnDocument: 'after' }
        ).populate('reportedBy', REPORTER_FIELDS).exec();

        // Work out why the update did not match to send a clear message
        if (!updatedAlert) {
            const alert = await Alert.findById(id).select('reportedBy confirmedBy verification.status').exec();
            if (!alert) {
                return res.status(404).json({ success: false, message: 'Incident not found.' });
            }
            if (alert.verification?.status !== 'verified') {
                return res.status(400).json({ success: false, message: 'Only verified incidents can be confirmed.' });
            }
            if (String(alert.reportedBy) === String(userId)) {
                return res.status(403).json({ success: false, message: 'You cannot confirm your own incident.' });
            }
            return res.status(409).json({ success: false, message: 'You have already confirmed this incident.' });
        }

        console.log(`[SUCCESS: alertRoutes.js, PATCH /confirm] Alert ${id} confirmed by user: ${userId}`);
        return res.status(200).json({
            success: true,
            message: 'Incident confirmed.',
            alert: updatedAlert.toPublicJSON(req.user),
        });
    } catch (error) {
        console.error('[ERROR: alertRoutes.js, PATCH /confirm]', error.message);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
})

// Route to remove your own confirmation from an incident
router.patch('/unconfirm/:id', generalRateLimiter, checkJwtToken, loadUserRole, async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;
        if (!isValidId(id)) {
            return res.status(400).json({ success: false, message: 'Invalid incident id.' });
        }

        const updatedAlert = await Alert.findOneAndUpdate(
            { _id: id, confirmedBy: userId },// Only matches if this user has confirmed it
            { $pull: { confirmedBy: userId }, $inc: { confirmationCount: -1 } },
            { returnDocument: 'after' }
        ).populate('reportedBy', REPORTER_FIELDS).exec();

        if (!updatedAlert) {
            const exists = await Alert.exists({ _id: id });
            if (!exists) {
                return res.status(404).json({ success: false, message: 'Incident not found.' });
            }
            return res.status(409).json({ success: false, message: 'You have not confirmed this incident.' });
        }

        console.log(`[SUCCESS: alertRoutes.js, PATCH /unconfirm] Confirmation on alert ${id} removed by user: ${userId}`);
        return res.status(200).json({
            success: true,
            message: 'Confirmation removed.',
            alert: updatedAlert.toPublicJSON(req.user),
        });
    } catch (error) {
        console.error('[ERROR: alertRoutes.js, PATCH /unconfirm]', error.message);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
})

/*──────────────────────────── DELETE ROUTES ──────────────────────────────────
   DELETE: DELETE — Used to remove information from the database
────────────────────────────────────────────────────────────────────────────────*/
// Route to delete an incident (moderator/admin only)
router.delete('/delete/:id', generalRateLimiter, checkJwtToken, loadUserRole, requireModerator, async (req, res) => {
    try {
        const { id } = req.params;
        if (!isValidId(id)) {
            return res.status(400).json({ success: false, message: 'Invalid incident id.' });
        }
        const deletedAlert = await Alert.findByIdAndDelete(id).exec();
        if (!deletedAlert) {
            console.error('[ERROR: alertRoutes.js, DELETE /delete] Incident not found:', id);
            return res.status(404).json({ success: false, message: 'Incident not found.' });
        }
        console.log(`[SUCCESS: alertRoutes.js, DELETE /delete] Alert ${id} deleted by user: ${req.user.id}`);
        return res.status(200).json({ success: true, message: 'Incident deleted.', id });
    } catch (error) {
        console.error('[ERROR: alertRoutes.js, DELETE /delete]', error.message);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
})

module.exports = router
