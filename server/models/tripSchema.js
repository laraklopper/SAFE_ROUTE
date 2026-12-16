const mongoose = require('mongoose');
const { TRAVEL_MODES, PUBLIC_TRANSPORT, PRIVATE_TRANSPORT, TRIP_STATUS } = require('../util/travelUtil');

const tripSchema = new mongoose.Schema({
    user: {
        type: mongoose.SchemaTypes.ObjectId,
        ref : 'User',
        required: true,
    },
    origin: {
        type: String,
    },
    destination: {
        type: String,
    },
    incidents: {
        type: mongoose.SchemaTypes.ObjectId,
        trim: true,
        ref: Alert,
    },
    transportMethod: {
        type: String,
        trim: true,
        enum : TRAVEL_MODES,
    },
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
    status: {
        type: String,
        enum: TRIP_STATUS,
        required : [true, 'trip status is required']
    },
    time: {
        type: String,
    },
    distance:{},
},{
    timestamps: true
});

module.exports = mongoose.model('trips', tripSchema)