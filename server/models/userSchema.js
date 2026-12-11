const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {},
    fullName: {},
    contactDetails: {
        email: {},
        phone: {},
    },
    reputation: {},
    home: {
        subarb: {}, //optional
        city :{},
        province: {},
    },
    password: {

    },
    role: {}
}, {
    timestamps: true,
    toJSON: {virtuals: true},
    toObject: {virtuals: true}
})