import React, { useCallback, useState } from 'react'
import '../styles/componentsCss/RoleRegistration.css'
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
import { RequiredMark, ROLE_STATUS } from '../util/formUtil';
/*Form for user role registration
- subject to age restrictions
- user Can only select one and selection cannot be changed after submission
moderator age and admin both require user to be atleast 21 years old
*/
export default function AdminRegisForm(
    {
        setError
    }
) {
    const [role, setRole] = useState(ROLE_STATUS)
    const [submitting, setSubmitting] = useState('')

    const setUserRole = useCallback(async () => {
        try {
                     const token = localStorage.getItem('token');//Retrieve token from localStorage
          if(!token) return;
          //Send a PATCH request to the '/auth/setAdmin' endpoint
      const response = await fetch('http://localhost:3001/auth/setUserRole', {
        method: 'PATCH',
        mode: 'cors',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        
      })
const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data?.message || `Failed to register as ${role}`);
        } catch (error) {
            
        }
    },[])

    const handleSubmit = (e) => {
        e.preventDefault()
        setUserRole()
    }
  return (
    <form id='roleRegisForm' method='PATCH' onSubmit={handleSubmit} aria-busy={submitting} aria-labelledby='formTitle'>
        <p className='visually-hidden' id='formTitle'>ROLE REGISTRATION FORM</p>
           <div id='roleRegisInput'>
           <Stack direction="horizontal" gap={3}>
      <div className="p-2" id='roleRegisBlock1'>
        <label className='roleRegisLabel' htmlFor='role'>REGISTER AS:</label>
        <select
        className='input'
        required
        id='selectRole'
        // name=''
        // value={}
        >
            <option value={''}>SELECT</option>
            {ROLE_STATUS.map((role) => (
                <option className='roleOpt' key={role} value={role}>{role}</option>
            ))}
        </select>
        <RequiredMark/>
      </div>
      <div className="p-2"></div>
      <div className="vr" />
      <div className="p-2 ms-auto">
        <p className='inputMsg'>SELECT USER ROLE</p>
      </div>
    </Stack>
    <Stack direction="horizontal" gap={3}>
      <div className="p-2">First item</div>
      <div className="p-2 ms-auto"/>
      <div className="vr" />
      <div className="p-2">
        <Button
        variant='light'
        id='roleRegisBtn'
        type='submit'
        // disabled={}

        >
          {submitting ? 'REGISTERING...' : 'REGISTER AS ADMIN'}
        </Button>
      </div>
    </Stack>
           </div>
        
    </form>
  )
}
