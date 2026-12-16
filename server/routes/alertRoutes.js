/*alertRoutes.js
GET - /alert/fetchIncidents - fetch verified incidents
GET - /alert/fetchIncidents/:id
GET - /alerts/fetchPending - fetch pending unverified incidents
POST - /alerts/addIncident - add new incident/alert
PATCH - /alerts/verify/:id - MODERATOR/ADMIN VERIFICATION
PATCH - /alerts/confirm/:id - Confirm a verified alert (once per user, not your own alert).
PATCH - /alerts/unconfirm - Remove your own confirmation from an alert.
DELETE - /alerts/delete/:id - delete an incident(alert)
*/
const express = require('express');
const Alert = require('../models/alertSchema');
const { checkJwtToken, generalRateLimiter } = require('./middleware');
const { CATEGORIES } = require('../util/alertUtil');
const { PROVINCES } = require('../util/userUtil');

const router = express.Router()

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

module.exports = router
