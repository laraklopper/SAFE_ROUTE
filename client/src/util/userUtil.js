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
    province: '',//string enum: ['commuter', 'moderator', 'admin '],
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
    province: '',//string enum: ['commuter', 'moderator', 'admin '],
  },
  reputation: '',
  password: '',
  role: '',//string enum: ['commuter', 'moderator', 'admin ']
  /* Consent for admin users to see this account's details. Starts false so
  the checkbox is unticked, and registration is refused until it is given. */
  adminDataConsent: false
}

export const ADMIN_MIN_AGE = 21
export const USER_MIN_AGE = 16
export const ADMIN_STATUS = ['YES', 'NO']

export const PROVINCES = ['Eastern Cape', 'Free State', 'Gauteng', 'KwaZulu-Natal', 'Limpopo', 'Mpumalanga', 'Northern Cape', 'North West', 'Western Cape']

