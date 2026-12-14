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

module.exports ={ emailRegex, phoneRegex, PROVINCES, USER_MIN_AGE, ADMIN_MIN_AGE, ADMIN_MIN_ACCOUNT_AGE_MS, ROLE_REOFFER_MS}