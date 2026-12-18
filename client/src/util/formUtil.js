import { Asterisk } from "lucide-react"

export const ADMIN_MIN_AGE = 21
export const USER_MIN_AGE = 16
export const ROLE_STATUS = ['COMMUTER', 'MODERATOR', 'ADMIN']

export const PROVINCES = ['Eastern Cape', 'Free State', 'Gauteng', 'KwaZulu-Natal', 'Limpopo', 'Mpumalanga', 'Northern Cape', 'North West', 'Western Cape']

// Same rules as the server (server/models/userSchema.js and routes/middleware.js)
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const PHONE_REGEX = /^(\+27|0)[6-8][0-9]{8}$/
export const PASSWORD_REGEX = /^(?=.*[^A-Za-z0-9]).{8,}$/

// Red asterisk used to mark required fields
export const RequiredMark = () => (
    <Asterisk color='#C22419' fontWeight={700} size={12} aria-hidden='true' focusable='false' />
)

export const ALERT_BODY = {
    // username: currentUser.username,
    anonymous: false,
    category: '',
    description: '',
    latitude: '',
    longitude: '',
    address: {
        city: '',
        province: '',
    },
    date: '',// YYYY-MM-DD, date the incident happened
}
export const CATEGORIES = ['Robbery', 'Hijacking', 'Accident', 'Road Closure', 'Flooding', 'Pothole', 'Taxi-violence', 'Other']
// Statuses a moderator/admin can give an incident (same as REVIEW_STATUSES in server/routes/alertRoutes.js)
export const REVIEW_STATUSES = ['verified', 'resolved', 'dismissed']
// Roles that may verify, update and delete incidents
export const isStaffUser = (user) => ['admin', 'moderator'].includes(user?.role)
// Today's date as YYYY-MM-DD in local time (used as the default and max date)
export const todayISO = () => {
    const now = new Date();
    const offset = now.getTimezoneOffset() * 60000;
    return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}