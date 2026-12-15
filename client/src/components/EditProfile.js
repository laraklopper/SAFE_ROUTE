import React, { useCallback, useState } from 'react'
import '../styles/componentsCss/EditProfileForm.css'
import '../styles/componentsCss/FormSetup.css'
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
import { MapPin, Phone, RotateCcw } from 'lucide-react';
import { emptyProfileForm } from '../util/userUtil';
import { PROVINCES, RequiredMark } from '../util/formUtil';

export default function EditProfile(
    {currentUser}
) {
    const [editUserData, setEditUserData] = useState(emptyProfileForm)
    const [contactMsg, setContactMsg] = useState(false)

    
    const resetForm = useCallback(() => {
         const confirmClear = window.confirm('Are you sure you want to clear the form?');
    if (!confirmClear) return;// If user cancels, exit the function
    setEditUserData(emptyProfileForm)
    },[])
    const handleInputChange = (event) => {
    const { name, value } = event.target;
    if (name.includes('.')) {// Check if the input name represents a nested object field
      const [parent, field] = name.split('.');// Split the field name into parent and child keys
      setEditUserData((prev) => ({// Update nested state without removing existing nested values
        ...prev,
        [parent]: {
          ...prev[parent],
          [field]: value// Update only the specific nested field
        }
      }))
    } else {
        // Update normal top-level (not nested) fields
      setEditUserData((prev) => ({
         ...prev, 
         [name]: value 
        }))
    }
  }
const handleConsentChange = (event) => {
    const { checked } = event.target;
    setEditUserData((prev) => ({ 
        ...prev, 
        adminDataConsent: checked 
    }))
  }


  return (
    <form id='editProfileForm'>
        <div id='formHeadingBlock'>
            <h3 id='formHeaing'>EDIT PROFILE:</h3>
        </div>
        <div id='editProfileInput'>
            <fieldset id='editProfileGroup1'>
                <legend>Basic User Details</legend>
                {/* STACK 1 */}
                <Stack direction="horizontal" gap={3} id='editProfileStack1'>
      <div className="p-2" id='editUsernameBlock'>
      {/* USERNAME: */}
        <label className='editUserLabel'>EDIT USERNAME</label>
        <div className='inputDiv'>
            <input
                className='input'
                id='editUserNameInput'
                placeholder={currentUser.username || 'USERNAME'}
                name='username'
                value={editUserData.username}
                onChange={handleInputChange}
            />
        </div>
      </div>
      <div className="p-2 ms-auto"/>
      <div className="p-2"/>
    </Stack>
    {/* STACK 2 */}
<Stack direction="horizontal" gap={3} id='editProfileStack2'>
{/* FULL NAME */}
      <div className="p-2" id='editFullNameBlock'>
        <label className='editUserLabel'>EDIT FULL NAME:</label>
        {/* FIRST NAME value={editUserData.fullName.firstName}*/}
        <div className='inputDiv'>
            <label className='editUserLabel' htmlFor='' hidden>EDIT FIRST NAME:</label>
            <input
                className='input'
                type='text'
                // id=''
                placeholder={currentUser.fullName.firstName || 'FIRST NAME'}
                name='fullName.firstName'
                value={editUserData.fullName.firstName}
                onChange={handleInputChange}
                // ARIA ATTRIBUTES:
            />
        </div> 
        {/* LAST NAME value={editUserData.fullName.lastName} */}
        <div className='inputDiv'>
            <label className='editUserLabel' htmlFor='' hidden>EDIT LAST NAME:</label>
            <input
                className='input'
                // id=''
                placeholder={currentUser.fullName.lastName || 'LAST NAME'}
                name='fullName.lastName'
                value={editUserData.fullName.lastName}
                onChange={handleInputChange}
                // ARIA ATTRIBUTES:
            />
        </div>
      </div>
       <div className="p-2 ms-auto"/>
      <div className="p-2"/>
    </Stack>
            </fieldset>
            {/* GROUP 2 */}
            <fieldset id='editProfileGroup2'>
            <legend> <Phone size={16} fontWeight={700} aria-hidden='true' focusable='false'/> Edit Contact Details</legend>
                 {/* STACK 3 */}
                 <Stack direction="horizontal" gap={3} id='editProfileStack3'>
      <div className="p-2" id='editContactBlock1'>
        <label className='editUserLabel'>EDIT EMAIL:</label>
        <div className='inputDiv'>
            <input
            className='input'
            type='email'
            placeholder={currentUser.contactDetails.email}
            name='contactDetails.email'
            value={editUserData.contactDetails.email}
            onChange={handleInputChange}
            onFocus={() => setContactMsg(true)}
            onBlur={() => setContactMsg(false)}
            // ARIA ATTRIBUTES:
            // aria-label=''
            aria-required='false'/>
        </div>
      </div>
      <div className="p-2"></div>
      <div className="p-2  ms-auto"></div>
    </Stack>
    {/* STACK 4 */}
     <Stack direction="horizontal" gap={3} id='editProfileStack4'>
      <div className="p-2" id='editContactBlock2'>
        <label className='editUserLabel'>EDIT CONTACT NUMBER:</label>
        <div className='inputDiv'>
            <input
            className='input'
            type='email'
            placeholder={currentUser.contactDetails.email}
            name='contactDetails.email'
            value={editUserData.contactDetails.email}
            onChange={handleInputChange}
            onFocus={() => setContactMsg(true)}
            onBlur={() => setContactMsg(false)}
            // ARIA ATTRIBUTES:
            // aria-label=''
            aria-required='false'/>
        </div>
      </div>
      <div className="p-2 ms-auto"></div>
      {contactMsg && (
        <div className="p-2">
           <p className='inputMsg'>WE WILL NEVER SHARE YOUR CONTACT DETAILS</p>
        </div>
      )}
      <div className="p-2"/>
    </Stack>
            </fieldset>
            {/* GROUP 3 */}
            <fieldset id='editProfileGroup3'>
                <legend><MapPin aria-hidden='true' focusable='false'/>Edit Address Details</legend>
                {/* STACK 5 */}
                <Stack gap={3} id='editProfileStack5'>
      <div className="p-2" id='editAddressBlock1'>
        <label className='editUserLabel'>UPDATE CITY/TOWN:</label>
        <input
        className='input'
        name=''
        value={editUserData.address.city}
        placeholder={currentUser.address.city}
        />
      </div>
      <div className="p-2" id='editAddressBlock2'>
        <label className='editUserLabel'>UPDATE PROVINCE:</label>
            <select
            className='input'
            // id=''
            name='address.city'
            value={editUserData.address.province}
            onChange={handleInputChange}
            >
                <option>{currentUser.address.province}</option>
                {PROVINCES.map && ((prov) => {
                    <option key={prov} value={prov}>{prov}</option>
                })}
            </select>
      </div>
    </Stack>
            </fieldset>
            {/* GROUP 4 */}
            <fieldset id='editProfileGroup4'>
                <legend>REQUIRED Admin data consent</legend>
                {/* STACK 6 */}
                <Stack direction="horizontal" gap={3} id='editProfileStack6'>
      <div className="p-2" id='editConsentBlock'>
        <label className='editUserLabel'><u>I CONSENT TO ADMIN USERS SEEING MY DETAILS:</u></label>
        <div className='checkBoxDiv'>
            <input
                type='checkBox'
                required
                name='adminDataConsent'
                checked={editUserData.adminDataConsent}
                onChange={handleConsentChange}
                // ARIA ATTRIBUTES:
                // aria-label=''
                aria-required='true'
            />
            <RequiredMark/>
        </div>
      </div>
      <div className="p-2 ms-auto"/>
      <div className="p-2"/>
    </Stack>
    {/* STACK 8 */}
    <Stack direction="horizontal" gap={3} id='editProfileStack8'>
      <div className="p-2" id='editRoleBlock'>
        <label className='editUserLabel'>ROLE:</label>
        <div className='inputDiv'>
            <input
                className='input'
                // id=''
                readOnly
                required
                placeholder={currentUser.role}
                name='role'
                value={currentUser.role}
                // ARIA ATTRIBUTES:
                // aria-label=''
                aria-readonly='true'
                aria-required='true'

            />
            <RequiredMark/>
        </div>
      </div>
      <div className="p-2 ms-auto"/>
      <div className="p-2"/>
    </Stack>
            </fieldset>
        </div>
        {/* ============END OF INPUT==================== */}
        <div id='editProfileGroup5'>
            <Stack direction="horizontal" gap={3} id='editProfileStack7'>
      <div className="p-2" aria-live='polite' aria-hidden='true' id='reqInfoBlock'>
        <RequiredMark/><p className='reqInfoText'>Indicates required information</p>
      </div>
      <div className="p-2 ms-auto">
        <Button
        variant='light'
        id='editProfileBtn'
        type='submit'
        // disabled={}
        >
            EDIT PROFILE
        </Button>
      </div>
      <div className="vr" />
      <div className="p-2">
        <Button
        variant='danger'
        id='clearFormBtn'
        onClick={resetForm}
        >
            <RotateCcw aria-hidden='true' focusable='false'/>RESET FORM
        </Button>
      </div>
    </Stack>
        </div>
    </form>
  )
}
