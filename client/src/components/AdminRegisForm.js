import React from 'react'
import '../styles/componentsCss/RoleRegistration.css'
import Stack from 'react-bootstrap/Stack';
import { ROLE_STATUS } from '../util/formUtil';
export default function AdminRegisForm() {
  return (
    <form id='roleRegisForm'>
        <p className='visually-hidden'>ROLE REGISTRATION FORM</p>
           <div id='roleRegisInput'>
           <Stack direction="horizontal" gap={3}>
      <div className="p-2" id='roleRegisBlock1'>
        <label className='roleRegisLabel' htmlFor='role'>REGISTER AS:</label>
        <select
        className='input'
        required
        id='selectRole'
        >
            <option value={''}>SELECT</option>
            {ROLE_STATUS.map((role) => (
                <option className='roleOpt' key={role} value={role}>{role}</option>
            ))}
        </select>
      </div>
      <div className="p-2"></div>
      <div className="vr" />
      <div className="p-2 ms-auto">
        <p>SELECT USER ROLE</p>
      </div>
    </Stack>
    <Stack direction="horizontal" gap={3}>
      <div className="p-2">First item</div>
      <div className="p-2 ms-auto">Second item</div>
      <div className="vr" />
      <div className="p-2">Third item</div>
    </Stack>
           </div>
        
    </form>
  )
}
