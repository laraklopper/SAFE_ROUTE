const mongoose = require('mongoose');
const { TRAVEL_MODES, PUBLIC_TRANSPORT, PRIVATE_TRANSPORT, TRIP_STATUS } = require('../util/travelUtil');

const tripSchema = new mongoose.Schema({
    user: {
        type: mongoose.SchemaTypes.ObjectId,
        ref : 'User',
        required: true,
    },
    date: {
        type: Date,
        required: [true, 'Trip date is required'],
    },
    origin: {
        type: String,
        required: true,
    },
    destination: {
        type: String,
    },
    incidents: {
        type: Boolean,
        default: false,
    },
    // Method: Public or Private
    transportMethod: {
        type: String,
        trim: true,
        required: [true, 'Transport method is required'],
        enum : TRAVEL_MODES,
    },
    // CONDITIONAL(based on travel mode)
    public: {
        type: String,
        trim: true,
        enum: PUBLIC_TRANSPORT
    },
    private: {
        type: String,
        trim: true,
        enum: PRIVATE_TRANSPORT,
    },
    cost: {//Optional
        type: String,
    },
    status: {
        type: String,
        enum: TRIP_STATUS,
        required : [true, 'trip status is required']
    },
    time: {
        type: String,
    },
    distance:{

    },
},{
    timestamps: true
});

module.exports = mongoose.model('trips', tripSchema)