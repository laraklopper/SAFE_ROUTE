/*tripRoutes.js
POST - /trips/addTrip - add a new trip/route for the logged-in user
*/
const express = require('express');
const Trips = require('../models/tripSchema')
const { checkJwtToken, generalRateLimiter } = require('./middleware');
const { TRAVEL_MODES, PUBLIC_TRANSPORT, PRIVATE_TRANSPORT, TRIP_STATUS } = require('../util/travelUtil');

const router = express.Router()

const TIME_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/// HH:MM (24h), the value sent by <input type='time'>

/*──────────────────────────── POST ROUTES ─────────────────────────────────────
   POST: CREATE — Used to submit new information to the database
────────────────────────────────────────────────────────────────────────────────*/
// Route to add a new trip (any logged-in user)
// body: { date (YYYY-MM-DD), tripRoute: { origin, destination }, method, public, private,
//         cost, status, time (HH:MM), distance, safetyDetails, incident }
router.post('/addTrip', generalRateLimiter, checkJwtToken, async (req, res) => {
    try {
        const userId = req.user.id;// Set by signToken in authRoutes.js
        const {
            date, tripRoute, method, public: publicMode, private: privateMode,
            cost, status, time, distance, safetyDetails, incident
        } = req.body || {};
        const { origin, destination } = tripRoute || {};

        // Required fields: reject non-string values (e.g. { "$gt": "" }) to block operator injection
        for (const [field, value] of Object.entries({ date, origin, destination, method, status, time })) {
            if (typeof value !== 'string' || !value.trim()) {
                console.error(`[ERROR: tripRoutes.js, POST /addTrip] Missing or invalid ${field}`);
                return res.status(400).json({ success: false, message: `A valid ${field} is required.` });
            }
        }
        // Optional fields must be strings (or numbers for cost/distance) when provided
        for (const [field, value] of Object.entries({ cost, distance, safetyDetails })) {
            if (value !== undefined && value !== null && typeof value !== 'string' && typeof value !== 'number') {
                console.error(`[ERROR: tripRoutes.js, POST /addTrip] Invalid ${field}`);
                return res.status(400).json({ success: false, message: `Invalid ${field}.` });
            }
        }

        // Transport method and status must be allowed values
        const transportMethod = method.trim();
        if (!TRAVEL_MODES.includes(transportMethod)) {
            console.error('[ERROR: tripRoutes.js, POST /addTrip] Invalid transport method:', method);
            return res.status(400).json({ success: false, message: 'Invalid transport method.' });
        }
        if (!TRIP_STATUS.includes(status.trim())) {
            console.error('[ERROR: tripRoutes.js, POST /addTrip] Invalid status:', status);
            return res.status(400).json({ success: false, message: 'Invalid trip status.' });
        }

        // The transport mode is required and must match the chosen method
        const mode = transportMethod === 'PUBLIC' ? publicMode : privateMode;
        const allowedModes = transportMethod === 'PUBLIC' ? PUBLIC_TRANSPORT : PRIVATE_TRANSPORT;
        if (typeof mode !== 'string' || !allowedModes.includes(mode.trim())) {
            console.error('[ERROR: tripRoutes.js, POST /addTrip] Invalid transport mode:', mode);
            return res.status(400).json({ success: false, message: `Please select a valid ${transportMethod.toLowerCase()} transport mode.` });
        }

        // Date of the trip (YYYY-MM-DD from the date input)
        const tripDate = new Date(date);
        if (Number.isNaN(tripDate.getTime())) {
            console.error('[ERROR: tripRoutes.js, POST /addTrip] Invalid date:', date);
            return res.status(400).json({ success: false, message: 'Invalid trip date.' });
        }
        if (!TIME_REGEX.test(time.trim())) {
            console.error('[ERROR: tripRoutes.js, POST /addTrip] Invalid time:', time);
            return res.status(400).json({ success: false, message: 'Time must be in HH:MM format.' });
        }

        // Cost and distance are optional, but must be non-negative numbers if provided
        const toOptionalNumber = (value) => (value === undefined || value === null || String(value).trim() === '') ? undefined : Number(value);
        const costValue = toOptionalNumber(cost);
        const distanceValue = toOptionalNumber(distance);
        for (const [field, value] of Object.entries({ cost: costValue, distance: distanceValue })) {
            if (value !== undefined && (!Number.isFinite(value) || value < 0)) {
                console.error(`[ERROR: tripRoutes.js, POST /addTrip] Invalid ${field}:`, value);
                return res.status(400).json({ success: false, message: `${field} must be a positive number.` });
            }
        }

        const newTrip = new Trips({
            user: userId,
            date: tripDate,
            tripRoute: { origin: origin.trim(), destination: destination.trim() },
            transportMethod,
            [transportMethod === 'PUBLIC' ? 'public' : 'private']: mode.trim(),// Only store the mode for the chosen method
            cost: costValue !== undefined ? String(costValue) : undefined,
            status: status.trim(),
            time: time.trim(),
            distance: distanceValue !== undefined ? String(distanceValue) : undefined,
            routeSafetyDetails: typeof safetyDetails === 'string' && safetyDetails.trim() ? safetyDetails.trim() : undefined,
            incidents: incident === true,
        });
        const savedTrip = await newTrip.save();// Runs schema validation (enums, max length, etc.)

        console.log(`[SUCCESS: tripRoutes.js, POST /addTrip] Trip ${savedTrip._id} added by user: ${userId}`);
        return res.status(201).json({// 201 (Created)
            success: true,
            message: 'Trip added successfully.',
            trip: savedTrip,
        });
    } catch (error) {
        // Mongoose schema validation errors -> 400 with readable messages
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map((e) => e.message);
            console.error('[ERROR: tripRoutes.js, POST /addTrip] Validation error:', messages);
            return res.status(400).json({ success: false, message: messages.join('. ') });
        }
        console.error('[ERROR: tripRoutes.js, POST /addTrip]', error.message);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
})

module.exports = router
