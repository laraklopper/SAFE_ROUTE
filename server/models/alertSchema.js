const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
    category: {},
    description: {},
    location: {},
    alertDate: {},
    reportedBy: {},
    confirmedBy: {},
    verification: {
        verifiedBy: '',
        verificationDate: '',
        status: '',
    },
    expiryDate: {},
}, {
    timestamps: true
})