const mongoose = require('mongoose');
const { TRAVEL_MODES, PUBLIC_TRANSPORT, PRIVATE_TRANSPORT, TRIP_STATUS } = require('../util/travelUtil');

const tripSchema = new mongoose.Schema({
    // Field for username
    user: {
        type: mongoose.SchemaTypes.ObjectId,
        ref : 'User',
        required: true,
    },
    // Field for trip date
    date: {
        type: Date,
        required: [true, 'Trip date is required'],
          // Reject dates in the future
        validate: {
            validator: (d) => d <= new Date(),
            message: 'Trip date cannot be in the future' 
        },
    },
    //========NESTED TRIP ROUTE OBJECT==============
    tripRoute: {
        origin: {
            type: String,
            trim: true, 
            required: [true, 'Trip origin is required'],
        },
        destination: {
            type: String,
            trim: true,
            required: [true, 'Destination is required']
        },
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
    //Field for trip time
    time: {//Time the trip started
        type: String,
        required: [true, 'Time is required'],
    },
    //Optional field for distance
    distance:{
        type: String,
        trim: true,
    },
    // Optional Field for route safety details
    routeSafetyDetails:{
        type: String,
        trim: true,
        maxlength: [500, 'Safety detials cannot exceed 500 characters'],// Maximum length.
    },
    //Optional Boolean Field for incident that took place
    incidents: {
        type: Boolean,
        default: false,
    },
},{
    timestamps: true
});


module.exports = mongoose.model('trips', tripSchema)