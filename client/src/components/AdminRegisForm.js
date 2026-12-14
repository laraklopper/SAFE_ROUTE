import React, { useCallback, useState } from 'react'
import '../styles/componentsCss/RoleRegistration.css'
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
import { ADMIN_MIN_AGE } from '../util/formUtil';
import { API_URL, readJson } from '../util/api';
import { X } from 'lucide-react';
/*Moderator/admin offer (shown on the Notifications page)
- Every user registers as a commuter
- Eligible commuters (age ADMIN_MIN_AGE+, account old enough) are offered moderator/admin once
  - accept:  PATCH /auth/setRole  { role }
  - decline: PATCH /auth/decline
- Moderators/admins can remove their status: PATCH /auth/clearAdmin
- Declined or cleared offers are offered again after 6 months (decided by the server)
*/

// Roles that can be accepted from the offer
export const ELEVATED_ROLES = ['MODERATOR', 'ADMIN']

// True if the role panel should be shown for this user
export const showRolePanel = (user) =>
  Boolean(user?.roleOfferAvailable) || ELEVATED_ROLES.includes(String(user?.role || '').toUpperCase())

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

    const currentRole = String(currentUser?.role || '').toUpperCase()
    const isElevated = ELEVATED_ROLES.includes(currentRole)

    // Shared PATCH request for /auth/setRole, /auth/decline and /auth/clearAdmin
    const sendRoleRequest = useCallback(async (path, body, successMsg) => {
        setError?.(null)
        setSuccess('')

        const token = localStorage.getItem('token');//Retrieve token from localStorage
        if (!token) {
          setError?.('Your session has expired. Please log in again.')
          return
        }

        setSubmitting(true)
        try {
          const response = await fetch(`${API_URL}/auth/${path}`, {
            method: 'PATCH',
            mode: 'cors',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: body ? JSON.stringify(body) : undefined
          })
          const data = await readJson(response)
          if (!response.ok) throw new Error(data?.message || 'Request failed')

          // Store the refreshed token (it carries the new role) and update the logged-in user
          if (data.token) localStorage.setItem('token', data.token)
          if (data.user) setCurrentUser?.(data.user)
          setSuccess(successMsg)
          setRole('')
        } catch (error) {
          console.error(`[ERROR: AdminRegisForm.js] /auth/${path} failed:`, error)
          setError?.(error.message || 'Unable to update your role. Please try again later.')
        } finally {
          setSubmitting(false)
        }
    },[setCurrentUser, setError])

    // ACCEPT: PATCH /auth/setRole
    const handleSubmit = (e) => {
        e.preventDefault()
        if (submitting) return
        if (!ELEVATED_ROLES.includes(role)) {
          setError?.('Please select a role.')
          return
        }
        sendRoleRequest('setRole', { role: role.toLowerCase() }, `You are now registered as a ${role.toLowerCase()}.`)
    }

    // DECLINE: PATCH /auth/decline
    const handleDecline = () => {
        if (submitting) return
        if (!window.confirm('Decline the moderator/admin offer? It will be offered again in 6 months.')) return
        sendRoleRequest('decline', null, 'Offer declined.')
    }

    // CLEAR: PATCH /auth/clearAdmin
    const handleClear = () => {
        if (submitting) return
        if (!window.confirm(`Remove your ${currentRole.toLowerCase()} status? You will become a commuter.`)) return
        sendRoleRequest('clearAdmin', null, 'Your status has been removed. You are now a commuter.')
    }

    // Moderator/admin: show the role with an option to remove it
    if (isElevated) {
      return (
        <div id='roleRegisForm' aria-live='polite'>
          {success && <p className='inputMsg'>{success}</p>}
          <Stack direction="horizontal" gap={3}>
            <div className="p-2">
              <p className='roleRegisLabel'>REGISTERED AS: {currentRole}</p>
            </div>
            <div className="p-2 ms-auto">
              <Button
              variant='warning'
              id='clearRoleBtn'
              type='button'
              onClick={handleClear}
              disabled={submitting}
              aria-busy={submitting}
              >
                {submitting ? 'REMOVING...' : `REMOVE ${currentRole} STATUS`}
              </Button>
            </div>
          </Stack>
        </div>
      )
    }

    // No offer available (not eligible, already answered, or within the 6 month wait)
    if (!currentUser?.roleOfferAvailable) {
      return success ? <p className='inputMsg' aria-live='polite'>{success}</p> : null
    }

  return (
    <form id='roleRegisForm' onSubmit={handleSubmit} aria-busy={submitting} aria-labelledby='formTitle'>
        <p className='visually-hidden' id='formTitle'>ROLE REGISTRATION FORM</p>
           <div id='roleRegisInput'>
           <Stack direction="horizontal" gap={3}>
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
              <option className='roleOpt' key={r} value={r}>{r}</option>
            ))}
        </select>
      </div>
      <div className="p-2"></div>
      <div className="vr" />
      <div className="p-2 ms-auto">
        <p className='inputMsg' id='roleRegisHelp'>
          YOU ARE ELIGIBLE TO BECOME A MODERATOR OR ADMIN ({ADMIN_MIN_AGE}+).
        </p>
      </div>
    </Stack>
    <Stack direction="horizontal" gap={3}>
      <div className="p-2">
        <p className='inputMsg'>
          IF YOU DECLINE, THE OFFER WILL BE MADE AGAIN IN 6 MONTHS.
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
        onClick={handleDecline}
        disabled={submitting}
        >
          DECLINE <X aria-hidden='true' focusable='false'/>
        </Button>
      </div>
    </Stack>
           </div>
    </form>
  )
}
