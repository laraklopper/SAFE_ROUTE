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
const router = express.Router()

module.exports = router