const mongoose = require('mongoose');

// =======REGULAR EXPRESSIONS=================
/*Basic email format: Regular expression for validating email formats*/
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
/*Regular expression for validating South African phone numbers
SA mobile: 0821234567 or +27821234567*/
const phoneRegex = /^(\+27|0)[6-8][0-9]{8}$/;
const PROVINCES = ['Eastern Cape', 'Free State', 'Gauteng', 'KwaZulu-Natal', 'Limpopo', 'Mpumalanga', 'Northern Cape', 'North West', 'Western Cape']

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'Username is required'],
        trim: true,
        unique: true,
        minlength: [2, 'Username must be at least 2 characters long'], // Minimum username length.
        maxlength: [50, 'Username cannot exceed 50 characters'],// Maximum username length.
    },
    //=================NESTED FULL NAME OBJECT===================
    fullName: {
        //Field for firstName
        firstName: {
            type: String,
            required: [true, 'User First Name is required'],
            trim: true,
            minlength: [2, 'First name must be at least 2 characters long'],
            maxlength: [50, 'First name cannot exceed 50 characters'],
        },
        //Field for lastName
        lastName: {
            type: String,
            required: [true, 'Last name is required'],
            trim: true,
            minlength: [3, 'Last name must be at least 3 characters long'],
            maxlength: [50, 'Last name cannot exceed 50 characters'],
        },
    },
     //==========NESTED CONTACT DETAILS OBJECT==================
    contactDetails: {
        //Field for email
        email: {
            type: String,
            required: [true, 'Email address is required'],
            unique: true,
            lowercase: true,
            trim: true,
            validate: {
                validator: (v) => emailRegex.test(v),
                message: (props) => `${props.value} is not a valid email address`
            },
        },
         //Field for phone number
        contactNumber: {
            type: String,
            required: [true, 'Phone number is required'],
            unique: true,
            trim: true,
            validate: {
                validator: (v) => phoneRegex.test(v),
                 message: 'Invalid South African contact number (e.g., +27 82 123 4567 or 082 123 4567)' 
            },
        },
    },
    
        /*Field for Date of Birth
     minimum age 16 years, minimum admin age 21 years*/
    dateOfBirth: {
        type: Date,// specify data type as date
        required: [true, 'Date of birth is required'],
        // Date of Birth validation
        validate: {
            validator: function (value) {
                if (!value || value > new Date()) return false;             
                const today = new Date();
                let age = today.getFullYear() - value.getFullYear();
                const m = today.getMonth() - value.getMonth();
                if (m < 0 || (m === 0 && today.getDate() < value.getDate())) {
                    age--;
                }
                return age >= 16;
            },
            message: 'User must be at least 16 years old',
        },
    },
    address: {
        city :{
            type: String,
            required: [true, 'City/town is required'],
            trim: true
        },
        province: {
            type: String,
            enum: {values: PROVINCES, message: '{VALUE} is not a valid province'},
            required: [true, 'Province is required'],
        },
    },
    reputation: {
        type: Number,
        default: 0,
    },
    /*Field for user password
     *required for login
     Stored as a bcrypt hash (hashed by the hashPassword
     middleware in routes/middleware.js before saving)*/
    password: {
        type: String,
        required: [true, 'User password is required'],
        minlength: [8, 'Password must be at least 8 characters long'],
        maxlength: [1024, 'Password cannot exceed 1024 characters'],
        select: false,
    },
    // Field for user role
    // Setup after registration
    // DEFAULT TO COMMUTER ON REGISTRATION
    role: {
        type: String,
        enum: ['commuter', 'moderator', 'admin'],
        default: 'commuter',
    },
    /* State of the one-time moderator/admin offer (AdminRegisForm.js)
    - pending:  not answered yet
    - accepted: user upgraded via PATCH /auth/setRole
    - declined: user declined via PATCH /auth/decline
    - cleared:  user removed their status via PATCH /auth/clearAdmin
    Declined/cleared offers are offered again after ROLE_REOFFER_MS*/
    roleOfferStatus: {
        type: String,
        enum: ['pending', 'accepted', 'declined', 'cleared'],
        default: 'pending',
    },
    // When the offer was last accepted, declined or cleared
    roleOfferRespondedAt: {
        type: Date,
        default: null,
    },
     /*users must give admin users consent to see fullName and
    contactDetails*/
    adminDataConsent: {
        type: Boolean,
        required: [true, 'Consent for admin users to see your details is required'],
        validate: {
            validator: (v) => v === true,
            message: 'You must consent to admin users seeing your details to register'
        }
    },
}, {
    timestamps: true,
    toJSON: {virtuals: true},
    toObject: {virtuals: true}
})

// Helper function to calculate age in full years from a Date
const calculateAge = (dob) => {
    if (!(dob instanceof Date) || Number.isNaN(dob.getTime())) return null;
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    // Subtract a year if the birthday has not happened yet this year
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
        age--;
    }
    return age;
};
//===============VIRTUALS==========================
/*All virtuals use optional chaining so they don't crash when a
query projection excludes the nested object (e.g. .select('username'))*/

// Virtual field to return full name as a single string
userSchema.virtual('fullNameString').get(function () {
    const { firstName = '', lastName = '' } = this.fullName || {};
    return `${firstName} ${lastName}`.trim();
});

// Virtual to generate a contact details string
userSchema.virtual('contactDetailsString').get(function () {
    const { email = '', contactNumber = '' } = this.contactDetails || {};
    return `Email: ${email}, Phone: ${contactNumber}`;
});
// Virtual to generate a single-line address string (skips empty parts such as line2)
userSchema.virtual('addressString').get(function () {
    const { city, province } = this.address || {};
    return [city, province].filter(Boolean).join(', ');
});
// Virtual to return the user's current age in full years
userSchema.virtual('age').get(function () {
    return calculateAge(this.dateOfBirth);
});

module.exports = mongoose.model('User', userSchema)