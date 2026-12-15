// alertUtil.js
const mongoose = require('mongoose');

const CATEGORIES = ['Robbery', 'Hijacking ', 'Accident', 'Road Closure', 'Flooding', 'Pothole', 'Taxi-violence', 'Other']
const ALERT_STATUSES = ['pending', 'verified', 'resolved', 'dismissed'];
const ALERT_LIVE_DAYS = 7; // days an alert stays on the live feed
// One day in milliseconds (used to calculate the expiry date)
const DAY_MS = 24 * 60 * 60 * 1000;
const isLngLat = ([lng, lat] = []) =>
  lng >= -180 && lng <= 180 && lat >= -90 && lat <= 90; // valid world coordinates

// GeoJSON Point — coordinates are [longitude, latitude]
const pointSchema = new mongoose.Schema({
    type: { 
        type: String, 
        enum: ['Point'], 
        default: 'Point' 
    },
    coordinates: {
      type: [Number],
      required: true,
      validate: {
        validator: (c) => c.length === 2 && isLngLat(c),
        message: 'coordinates must be [lng, lat]', // longitude first!
      },
    },
  },
  { _id: false } // no _id on the sub-document
)

module.exports = {pointSchema, DAY_MS, ALERT_STATUSES, CATEGORIES, ALERT_LIVE_DAYS}