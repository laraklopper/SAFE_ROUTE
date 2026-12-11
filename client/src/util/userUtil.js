// Empty form values, shared by the initial state and the CLEAR FORM button
export const emptyNewUser = {
  username: '',
  fullName: {
    firstName: '',
    lastName: ''
  },
  contactDetails: {
    email: '',
    contactNumber: '',
  },
  dateOfBirth: '',
  address: {
    city: '',
    province: '',
  },
  reputation: '',
  password: '',
  role: '',//['commuter', 'moderator', 'admin ']
  /* Consent for admin users to see this account's details. Starts false so
  the checkbox is unticked, and registration is refused until it is given. */
  adminDataConsent: false
}