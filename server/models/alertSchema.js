const mongoose = require('mongoose');
const { CATEGORIES, pointSchema, ALERT_STATUSES, ALERT_LIVE_DAYS, DAY_MS } = require('../util/alertUtil');
const { PROVINCES } = require('../util/userUtil');

const alertSchema = new mongoose.Schema({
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
    // Field for alert category
    category: {
        type: String,
        enum: CATEGORIES,
        required: [true, 'alert category is required'],
        trim: true,
    },
    // Field for alert description
    description: {
        type: String,
        required: [true, 'alert description is required'],
        trim: true,
        maxlength: 500,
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
    //GEOGRAPHIC COORDINATES
    location: {
        type: pointSchema,
        required: [true, 'alert location is required'],
    },
    // =========NESTED ADDRESS OBJECT============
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
        //Field for verification date (cannot be in the future)
        date:{
            type: Date,
            validate: {
                validator: (d) => d <= new Date(),
                message: 'verification cannot be in the future' },
        },
        //Field for alert status (one of ALERT_STATUSES, starts as 'pending')
        status: {
            type: String,
            enum: ALERT_STATUSES,
            default: 'pending'
        },
    },
    // Date the alert leaves the live feed. Empty until a moderator/admin verifies it,
    // then set to ALERT_LIVE_DAYS after verification (see liveUntil and PATCH /alerts/verify/:id)
    expiryDate: {
        type: Date
    },
}, {
    timestamps: true,
    toJSON: {virtuals: true},
    toObject: {virtuals: true}
})

// Expiry date for an alert verified at the given date: ALERT_LIVE_DAYS (7 days) later
alertSchema.statics.liveUntil = (verifiedAt = new Date()) =>
    new Date(verifiedAt.getTime() + ALERT_LIVE_DAYS * DAY_MS);

// ---------- Query helpers ----------
// Chainable filter for alerts that should show on the live feed:
// verified and not yet expired. Usage: Alert.find().live()
/*alertSchema.query.live = function () {
  return this.where({ 'verification.status': 'verified', expiresAt: { $gt: new Date() } }); // Alert.find().live()
};*/

// ---------- Methods ----------
/*Safe JSON for a given viewer: hides reporter on anonymous alerts unless viewer is admin, moderator
or the reporter. viewer is req.user from checkJwtToken + loadUserRole ({ id, role }).
reportedBy should be populated with 'username' before calling this*/
alertSchema.methods.toPublicJSON = function (viewer = {}) {
    const viewerId = viewer.id ? String(viewer.id) : '';
    const staff = ['admin', 'moderator'].includes(viewer.role);
    const reporter = this.reportedBy;
    const reporterId = String(reporter?._id ?? reporter ?? '');
    const isOwner = Boolean(viewerId) && reporterId === viewerId;
    const [longitude, latitude] = this.location?.coordinates || [];// GeoJSON is [longitude, latitude]

    return {
        id: this._id,
        // Reporter username (null when anonymous and the viewer may not see it)
        reportedBy: this.isAnonymous && !staff && !isOwner ? null : (reporter?.username ?? null),
        isAnonymous: this.isAnonymous,
        isOwner,// Viewer reported this alert (cannot confirm their own alert)
        category: this.category,
        description: this.description,
        alertDate: this.alertDate,
        latitude,
        longitude,
        address: { city: this.address?.city, province: this.address?.province },
        confirmationCount: this.confirmationCount,
        confirmedByMe: (this.confirmedBy || []).some((u) => String(u?._id ?? u) === viewerId),
        verification: {
            status: this.verification?.status || 'pending',
            date: this.verification?.date || null,
        },
        expiryDate: this.expiryDate,
        isExpired: Boolean(this.expiryDate) && this.expiryDate <= new Date(),// No longer on the live feed
        createdAt: this.createdAt,
    };
}
module.exports = mongoose.model('Alert', alertSchema)