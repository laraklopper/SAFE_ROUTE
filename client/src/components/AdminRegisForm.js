import React, { useCallback, useMemo, useState } from 'react'
import '../styles/componentsCss/RoleRegistration.css'
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
import { ROLE_STATUS, ADMIN_MIN_AGE } from '../util/formUtil';
import { API_URL, readJson } from '../util/api';
import { X } from 'lucide-react';
/*Form for user role registration
- subject to age restrictions
- user Can only select one and selection cannot be changed after submission
moderator and admin both require user to be atleast 21 years old
*/

// Roles that require the user to be at least ADMIN_MIN_AGE years old
const ELEVATED_ROLES = ['MODERATOR', 'ADMIN']

// Age in full years from a date of birth (null if invalid)
const calculateAge = (dob) => {
  const date = new Date(dob)
  if (Number.isNaN(date.getTime())) return null
  const today = new Date()
  let age = today.getFullYear() - date.getFullYear()
  const m = today.getMonth() - date.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < date.getDate())) age--
  return age
}

export default function AdminRegisForm(
    {
        currentUser,
        setCurrentUser,
        setError
    }
) {
    const [role, setRole] = useState('')// Selected role ('' until the user picks one)
    const [submitting, setSubmitting] = useState(false)
    const [success, setSuccess] = useState('')

    const userAge = useMemo(() => calculateAge(currentUser?.dateOfBirth), [currentUser?.dateOfBirth])
    const meetsElevatedAge = userAge !== null && userAge >= ADMIN_MIN_AGE
    const roleLocked = Boolean(currentUser?.roleSelected)// Role already chosen, cannot be changed

    const setUserRole = useCallback(async (selectedRole) => {
        setError?.(null)
        setSuccess('')

        if (!ROLE_STATUS.includes(selectedRole)) {
          setError?.('Please select a role.')
          return
        }
        if (ELEVATED_ROLES.includes(selectedRole) && !meetsElevatedAge) {
          setError?.(`You must be at least ${ADMIN_MIN_AGE} years old to register as a ${selectedRole.toLowerCase()}.`)
          return
        }

        const token = localStorage.getItem('token');//Retrieve token from localStorage
        if (!token) {
          setError?.('Your session has expired. Please log in again.')
          return
        }

        setSubmitting(true)
        try {
          //Send a PATCH request to the '/auth/setUserRole' endpoint
          const response = await fetch(`${API_URL}/auth/setUserRole`, {
            method: 'PATCH',
            mode: 'cors',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ role: selectedRole.toLowerCase() })
          })
          const data = await readJson(response)
          if (!response.ok) throw new Error(data?.message || `Failed to register as ${selectedRole.toLowerCase()}`)

          // Store the refreshed token (it carries the new role) and update the logged-in user
          if (data.token) localStorage.setItem('token', data.token)
          if (data.user) setCurrentUser?.(data.user)
          setSuccess(`You are now registered as a ${selectedRole.toLowerCase()}.`)
          setRole('')
        } catch (error) {
          console.error('[ERROR: AdminRegisForm.js] Role registration failed:', error)
          setError?.(error.message || 'Unable to register role. Please try again later.')
        } finally {
          setSubmitting(false)
        }
    },[meetsElevatedAge, setCurrentUser, setError])

    const handleSubmit = (e) => {
        e.preventDefault()
        if (submitting || roleLocked) return
        setUserRole(role)
    }

    // Role already chosen: show it instead of the form
    if (roleLocked) {
      return (
        <div id='roleRegisForm' aria-live='polite'>
          {success && <p className='inputMsg'>{success}</p>}
          <p className='roleRegisLabel'>REGISTERED AS: {String(currentUser?.role || '').toUpperCase()}</p>
          <p className='inputMsg'>Your role has been set and cannot be changed.</p>
        </div>
      )
    }

  return (
    <form id='roleRegisForm' method='PATCH' onSubmit={handleSubmit} aria-busy={submitting} aria-labelledby='formTitle'>
        <p className='visually-hidden' id='formTitle'>ROLE REGISTRATION FORM</p>
           <div id='roleRegisInput'>
           <Stack direction="horizontal" gap={3}>
           {/* MAKE THIS FORM ACCESSIBLE IF THE USER
           - has been a user for 3 months (1 day for development)
           - meets the age requirements
           - is not a moderator or admin user
            */}
      <div className="p-2" id='roleRegisBlock1'>
        <label className='roleRegisLabel' htmlFor='selectRole'>REGISTER AS:</label>
        <select
        className='input'
        id='selectRole'
        name='role'
        value={role}
        onChange={(e) => setRole(e.target.value)}
        disabled={submitting}
        aria-required='true'
        aria-describedby='roleRegisHelp'
        >
            <option value={''}>SELECT</option>
            {ELEVATED_ROLES.map((r) => (
              <option
              className='roleOpt'
                  key={r}
                  value={r}
              >
              {r}
              </option>
            ))}
            {ROLE_STATUS.map((r) => (
                <option
                  className='roleOpt'
                  key={r}
                  value={r}
                  disabled={ELEVATED_ROLES.includes(r) && !meetsElevatedAge}
                >
                  {r}
                </option>
            ))}
        </select>
       
      </div>
      <div className="p-2"></div>
      <div className="vr" />
      <div className="p-2 ms-auto">
        <p className='inputMsg' id='roleRegisHelp'>
          SELECT USER ROLE. THIS CANNOT BE CHANGED LATER.
        </p>
      </div>
    </Stack>
    <Stack direction="horizontal" gap={3}>
      <div className="p-2">
        <p className='inputMsg'>
          {meetsElevatedAge
            ? `MODERATOR AND ADMIN REQUIRE AGE ${ADMIN_MIN_AGE}+`
            : `YOU MUST BE ${ADMIN_MIN_AGE}+ TO REGISTER AS MODERATOR OR ADMIN`}
        </p>
      </div>
     
      <div className="p-2 ms-auto">
        <Button
        variant='light'
        id='roleRegisBtn'
        type='submit'
        disabled={submitting || !role}
        >
          {submitting ? 'REGISTERING...' : `REGISTER AS ${role || 'ROLE'}`}
        </Button>
      </div>
       
      <div className="vr" />
      <div className="p-2 ">
        <Button
        variant='warning'
        id='exitRoleRegBtn'
        type='button'
        // onClick={}
        disabled={submitting}
        >
          EXIT <X aria-hidden='true' focusable='false'/>
        </Button>
      </div>
    </Stack>
           </div>
    </form>
  )
}
