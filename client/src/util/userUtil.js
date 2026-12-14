import { EMAIL_REGEX, PASSWORD_REGEX, PHONE_REGEX, PROVINCES, USER_MIN_AGE } from './formUtil'

// Age in full years from a 'YYYY-MM-DD' string (null if invalid)
const calculateAge = (dobString) => {
  const dob = new Date(dobString)
  if (Number.isNaN(dob.getTime())) return null
  const today = new Date()
  let age = today.getFullYear() - dob.getFullYear()
  const m = today.getMonth() - dob.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--
  return age
}

/* Validate the registration form before sending it.
Returns an error message string, or null if everything is valid. */
export const validateRegistration = (data) => {
  const username = (data.username || '').trim()
  const firstName = (data.fullName?.firstName || '').trim()
  const lastName = (data.fullName?.lastName || '').trim()
  const email = (data.contactDetails?.email || '').trim()
  const contactNumber = (data.contactDetails?.contactNumber || '').replace(/\s+/g, '')
  const city = (data.address?.city || '').trim()
  const province = data.address?.province || ''

  if (username.length < 2 || username.length > 50) return 'Username must be between 2 and 50 characters.'
  if (firstName.length < 2) return 'First name must be at least 2 characters long.'
  if (lastName.length < 3) return 'Last name must be at least 3 characters long.'
  if (!data.dateOfBirth) return 'Date of birth is required.'
  const age = calculateAge(data.dateOfBirth)
  if (age === null || age < 0) return 'Please enter a valid date of birth.'
  if (age < USER_MIN_AGE) return `You must be at least ${USER_MIN_AGE} years old to register.`
  if (!EMAIL_REGEX.test(email)) return 'Please enter a valid email address.'
  if (!PHONE_REGEX.test(contactNumber)) return 'Please enter a valid South African mobile number (e.g. 0821234567).'
  if (!city) return 'City/town is required.'
  if (!PROVINCES.includes(province)) return 'Please select a province.'
  if (!PASSWORD_REGEX.test(data.password || '')) return 'Password must be at least 8 characters long and contain one special character.'
  if (data.adminDataConsent !== true) return 'You must consent to admin users seeing your details to register.'
  return null
}

//State to hold the login form data
export const MAIN_USER_DATA = {
  username: '',
  password: '',
}

// Empty form values, shared by the initial state and the CLEAR FORM button
export const INITIAL_USER_DATA = {
  username: '',//String
  fullName: {//NESTED OBJECT
    firstName: '',//String(text)
    lastName: '',//String(text)
  },
  contactDetails: {//NESTED OBJECT
    email: '',//String[regex]
    contactNumber: '',//String [regex]
  },
  dateOfBirth: '',//date
  address: {//NESTED OBJECT
    city: '',//string(text)
    province: '',//string enum: [PROVINCES],
  },
  reputation: '',
  password: '',
  role: '',//string enum: ['commuter', 'moderator', 'admin ']
  /* Consent for admin users to see this account's details. Starts false so
  the checkbox is unticked, and registration is refused until it is given. */
  adminDataConsent: false
}

export const EMPTY_USER = {
  username: '',//String
  fullName: {//NESTED OBJECT
    firstName: '',//String(text)
    lastName: '',//String(text)
  },
  contactDetails: {//NESTED OBJECT
    email: '',//String[regex]
    contactNumber: '',//String [regex]
  },
  dateOfBirth: '',//date
  address: {//NESTED OBJECT
    city: '',//string(text)
    province: '',//string enum: [PROVINCES],
  },
  reputation: '',
  password: '',
  role: '',//string enum: ['commuter', 'moderator', 'admin ']
  /* Consent for admin users to see this account's details. Starts false so
  the checkbox is unticked, and registration is refused until it is given. */
  adminDataConsent: false
}



