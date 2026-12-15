const mongoose = require('mongoose');
const { CATEGORIES, pointSchema, ALERT_STATUSES } = require('../util/alertUtil');
const { PROVINCES } = require('../util/userUtil');

const alertSchema = new mongoose.Schema({
    category: {
        type: String,
        enum: CATEGORIES,
        required: [true, 'alert category is required'],
        trim: true,
    },
    description: {
        type: String,
        required: [true, 'alert description is required'],
        trim: true,
        maxlength: 500,
    },
    location: {
        type: pointSchema,
        required: [true, 'alert location is required'],
    },
    address: {
        city: {
            type: String,
            trim: true,
            required: [true, 'City or Town is required'],
            minlength: [2, 'City or town name must be at least 2 characters long'],
            maxlength: [50, 'City or town name cannot exceed 50 characters'],
            },
            province: {
                type: String,
                required: [true, 'Province is required'],
                trim: true,
                enum: PROVINCES,
            },
        },
        // Field for alert date (when the incident happened, not when it was reported)
        alertDate: {
            type: Date,
            required: [true, 'alert date is required'],
            // Reject dates in the future
            validate: {
                validator: (d) => d <= new Date(),
                message: 'alert date cannot be in the future' 
            },
    },//When it happened
    //Field for User who reported the alert
    reportedBy: {
        type: mongoose.SchemaTypes.ObjectId,
        ref: 'User',
        required: true,
    },
    //Optional field if user who reported the alert wants to be kept anonymous
    //(reporter is hidden from other users except admin + moderator users)
    isAnonymous: {
        type: Boolean,
        default: false
    },
      //Field for how many users confirmed the alert/report
    //(should match confirmedBy.length so it can be read without loading the array)
    confirmationCount: {
        type: Number,
        default: 0,
        min: 0
    },
    //Field for the users who confirmed the alert (one confirmation per user).
    confirmedBy: {
        type: [{ type: mongoose.SchemaTypes.ObjectId, ref: 'User' }],
        default: [],
    },
    //=========NESTED alertVerification OBJECT================
    //Tracks the admin review of the alert
    verification: {
         //Field for admin or moderator user who verified the alert (empty until admin or moderator verifies it)
        verifiedBy: {
            type: mongoose.SchemaTypes.ObjectId,
            ref: 'User',
        },
        verificationDate: {
             type: Date,
              validate: {
                validator: (d) => d <= new Date(),
                message: 'verification cannot be in the future' },
        },
        status: {
            type: String,
            enum: ALERT_STATUSES,
            default: 'pending'
        },
    },
    // expiryDate: {
    //     type: Date
    // },
}, {
    timestamps: true,
    toJSON: {virtuals: true},
    toObject: {virtuals: true}
})
