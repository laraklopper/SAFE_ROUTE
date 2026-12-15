/*userUtil.js */
// ==========REGULAR EXPRESSIONS==========================
/*Basic email format: Regular expression for validating email formats*/
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
/*Regular expression for validating South African phone numbers
SA mobile: 0821234567 or +27821234567*/
const phoneRegex = /^(\+27|0)[6-8][0-9]{8}$/;
// =========ADDRESS DETAILS
const PROVINCES = ['Eastern Cape', 'Free State', 'Gauteng', 'KwaZulu-Natal', 'Limpopo', 'Mpumalanga', 'Northern Cape', 'North West', 'Western Cape']

// =========AGE AND ACCOUNT REQUIREMENTS============
// Registration requirement (RegistrationForm.js)
const USER_MIN_AGE = 16;// All users must be 16 or older to register
// Admin requirements (AdminRegisForm.js)
const ADMIN_MIN_AGE = 21;// Admin users must be 21 or older
const ADMIN_MIN_ACCOUNT_AGE_MS = 24 * 60 * 60 * 1000;// User for 1 day during development (6 months in production)
// Declined or cleared moderator/admin offers are offered again after this long
const ROLE_REOFFER_MS = 183 * 24 * 60 * 60 * 1000;// ~6 months

// =========USER HELPERS============
// Age in full years from a Date (null if invalid)
const calculateAge = (dob) => {
    const date = dob instanceof Date ? dob : new Date(dob);
    if (Number.isNaN(date.getTime())) return null;
    const today = new Date();
    let age = today.getFullYear() - date.getFullYear();
    const m = today.getMonth() - date.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < date.getDate())) age--;
    return age;
};

/* Reason the user cannot receive the moderator/admin offer right now,
or null if the offer is available. Used by /setRole, /decline and toPublicUser */
const roleOfferBlockReason = (user) => {
    if (user.role !== 'commuter') return 'You already have an elevated role';
    const age = calculateAge(user.dateOfBirth);
    if (age === null || age < ADMIN_MIN_AGE) return `You must be at least ${ADMIN_MIN_AGE} years old to become a moderator or admin`;
    const createdAt = user.createdAt ? new Date(user.createdAt).getTime() : NaN;
    if (Number.isNaN(createdAt) || Date.now() - createdAt < ADMIN_MIN_ACCOUNT_AGE_MS) {
        return 'Your account is too new to become a moderator or admin. Please try again later';
    }
    const status = user.roleOfferStatus || 'pending';
    if (status === 'declined' || status === 'cleared') {
        const respondedAt = user.roleOfferRespondedAt ? new Date(user.roleOfferRespondedAt).getTime() : 0;
        if (Date.now() - respondedAt < ROLE_REOFFER_MS) return 'The moderator/admin offer is not available yet';
    }
    return null;
};
const isRoleOfferAvailable = (user) => roleOfferBlockReason(user) === null;

// Shape the user data sent back to the client (never includes the password)
const toPublicUser = (user) => ({
    id: user._id,
    username: user.username,
    fullName: user.fullName,
    contactDetails: user.contactDetails,
    address: user.address,
    dateOfBirth: user.dateOfBirth,
    role: user.role,
    roleOfferStatus: user.roleOfferStatus || 'pending',
    roleOfferAvailable: isRoleOfferAvailable(user),// Show the moderator/admin offer notification
    reputation: user.reputation,
    createdAt: user.createdAt,
});

module.exports ={ emailRegex, phoneRegex, PROVINCES, USER_MIN_AGE, ADMIN_MIN_AGE, ADMIN_MIN_ACCOUNT_AGE_MS, ROLE_REOFFER_MS, calculateAge, roleOfferBlockReason, isRoleOfferAvailable, toPublicUser}