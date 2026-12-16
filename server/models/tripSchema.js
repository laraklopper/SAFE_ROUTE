const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
    name: {},
    origin: {},
    destination: {},
    incidents: {},
    transportMethod: {},
    status: {},
    time: {},
    distance:{},
},{
    timestamps: true
});

module.exports = mongoose.model('trips', tripSchema)