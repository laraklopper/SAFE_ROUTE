//EditProfile.js
//IMPORT REQUIRED MODULES AND PACKAGES
import React, { useCallback, useState } from 'react'
// IMPORT CSS STYLESHEETS
import '../styles/componentsCss/EditProfileForm.css'
import '../styles/componentsCss/FormSetup.css'
// IMPORT BOOTSTRAP COMPONENTS
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
// IMPORT ICONS FROM LUCIDE-REACT
import { MapPin, Phone, RotateCcw } from 'lucide-react';
// IMPORT UTILITY FUNCTIONS
import { emptyProfileForm } from '../util/userUtil';
import { PROVINCES, RequiredMark } from '../util/formUtil';

//EditProfile function component
export default function EditProfile(//Export default EditProfile.js function component
    {//PROPS PASSED FROM PARENT COMPONENT(Profile.js)
        currentUser, 
        editUserData, 
        setEditUserData, 
        editProfile, 
        loadingEdit
    }
) {
    //===========STATE VARIABLES==================
    const [contactMsg, setContactMsg] = useState(false)

    //========EVENT LISTENERS===================
  //Function to clear form
    const resetForm = useCallback(() => {
         const confirmClear = window.confirm('Are you sure you want to clear the form?');
        if (!confirmClear) return;// If user cancels, exit the function
        setEditUserData(emptyProfileForm)
    },[setEditUserData])

    //Function to handle input changes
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
  //Function to handle changes in the consent checkbox
const handleConsentChange = (event) => {
    const { checked } = event.target;
    setEditUserData((prev) => ({ 
        ...prev, 
        adminDataConsent: checked 
    }))
  }

  //Function for form submission
  const handleUpdate = (e) => {
    e.preventDefault()
    editProfile()
  }

  //=================JSX RENDERING=============================//
  return (
    <form id='editProfileForm' onSubmit={handleUpdate} method='PATCH' aria-labelledby='formTitle' aria-busy={loadingEdit}>
    {/* --------Screen Reader Heading------------ */}
    <p className='visually-hidden' id='formTitle'>EDIT PROFILE FORM:</p>
        <div id='formHeadingBlock'>
            <h3 id='formHeaing'>EDIT PROFILE:</h3>
        </div>
        {/* =======INPUT=================== */}
        <div id='editProfileInput'>
        {/* GROUP 1: Edit username + FullName */}
            <fieldset id='editProfileGroup1'>
                <legend>Basic User Details</legend>
                {/* STACK 1 */}
                <Stack direction="horizontal" gap={3} id='editProfileStack1'>
      <div className="p-2" id='editUsernameBlock'>
      {/* USERNAME: value={editUserData.username}*/}
        <label className='editUserLabel' htmlFor='editUserNameInput'>EDIT USERNAME</label>
        <div className='inputDiv'>
            <input
                className='input'
                id='editUserNameInput'
                type='text'
                autoComplete='username'
                placeholder={currentUser?.username || 'USERNAME'}
                name='username'
                value={editUserData.username}
                onChange={handleInputChange}
                minLength={2}
                maxLength={50}
                // ARIA ATTRIBUTES:
                aria-required='false'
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
            <label className='editUserLabel' htmlFor='editFirstNameInput' hidden>EDIT FIRST NAME:</label>
            <input
                className='input'
                type='text'
                id='editFirstNameInput'
                autoComplete='given-name'
                placeholder={currentUser?.fullName?.firstName || 'FIRST NAME'}
                name='fullName.firstName'
                value={editUserData.fullName.firstName}
                onChange={handleInputChange}
                // ARIA ATTRIBUTES:
                // aria-label=''
                aria-required='false'
            />
        </div> 
        {/* LAST NAME value={editUserData.fullName.lastName} */}
        <div className='inputDiv'>
            <label className='editUserLabel' htmlFor='editLastNameInput' hidden>EDIT LAST NAME:</label>
            <input
                className='input'
                type='text'
                id='editLastNameInput'
                autoComplete='family-name'
                placeholder={currentUser?.fullName?.lastName || 'LAST NAME'}
                name='fullName.lastName'
                value={editUserData.fullName.lastName}
                onChange={handleInputChange}
                // ARIA ATTRIBUTES:
                aria-required='false'
            />
        </div>
      </div>
       <div className="p-2 ms-auto"/>
      <div className="p-2"/>
    </Stack>
            </fieldset>
            {/* GROUP 2 : CONTACT DETAILS*/}
            <fieldset id='editProfileGroup2'>
            <legend> <Phone size={16} fontWeight={700} aria-hidden='true' focusable='false'/> Edit Contact Details</legend>
                 {/* STACK 3 */}
                 <Stack direction="horizontal" gap={3} id='editProfileStack3'>
      <div className="p-2" id='editContactBlock1'>
      {/* EMAIL: value={} */}
        <label className='editUserLabel' htmlFor='editEmailInput'>EDIT EMAIL:</label>
        <div className='inputDiv'>
            <input
            className='input'
            type='email'
            id='editEmailInput'
            autoComplete='email'
            placeholder={currentUser?.contactDetails?.email || 'EMAIL'}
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
        <label className='editUserLabel' htmlFor='editContactNumberInput'>EDIT CONTACT NUMBER:</label>
        <div className='inputDiv'>
            <input
            className='input'
            type='tel'
            id='editContactNumberInput'
            autoComplete='tel'
            placeholder={currentUser?.contactDetails?.contactNumber || 'CONTACT NUMBER'}
            name='contactDetails.contactNumber'
            value={editUserData.contactDetails.contactNumber}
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
                {/* CITY/TOWN : value={editUserData.address.city}*/}
      <div className="p-2" id='editAddressBlock1'>
        <label className='editUserLabel' htmlFor='editCityInput'>UPDATE CITY/TOWN:</label>
        <input
        className='input'
        type='text'
        id='editCityInput'
        autoComplete='address-level2'
        placeholder={currentUser?.address?.city || 'CITY/TOWN'}
        name='address.city'
        value={editUserData.address.city}
        onChange={handleInputChange}
        // ARIA ATTRIBUTES:
        // aria-label=''
        aria-required='false'
        />
      </div>
      <div className="p-2" id='editAddressBlock2'>
      {/* UPDATE PROVINCE: select: value={editUserData.address.province} 
      option= value={''}
      option= value={prov}
      */}
        <label className='editUserLabel' htmlFor='editProvinceSelect'>UPDATE PROVINCE:</label>
            <select
            className='input'
            id='editProvinceSelect'
            name='address.province'
            value={editUserData.address.province}
            onChange={handleInputChange}
            // ARIA ATTRIBUTES:
            aria-required='false'
            >
                {/* Empty value = keep the current province */}
                <option value={''}>{currentUser?.address?.province || 'SELECT PROVINCE'}</option>
                {PROVINCES.map((prov) => (
                    <option key={prov} value={prov}>{prov}</option>
                ))}
            </select>
      </div>
    </Stack>
            </fieldset>
            {/* GROUP 4: admin data consent + hidden readonly role */}
            <fieldset id='editProfileGroup4'>
                <legend>REQUIRED Admin data consent</legend>
                {/* STACK 6 */}
                <Stack direction="horizontal" gap={3} id='editProfileStack6'>
      <div className="p-2" id='editConsentBlock'>
        <label className='editUserLabel'><u>I CONSENT TO ADMIN USERS SEEING MY DETAILS:</u></label>
        <div className='checkBoxDiv'>
            <input
                type='checkbox'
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
    {/* STACK 8 (hidden)*/}
    <Stack direction="horizontal" gap={3} id='editProfileStack8' hidden>
    {/* ROLE value={currentUser.role} (hidden) */}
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
        disabled={loadingEdit}
        // ARIA ATTRIBUTES
        aria-label={loadingEdit ? 'Updating profile...': 'EDIT PROFILE'}
        >
            {loadingEdit ? 'Updating profile...': 'EDIT PROFILE'}
        </Button>
      </div>
      <div className="vr" />
      <div className="p-2">
        <Button
        variant='danger'
        id='clearFormBtn'
        type='button'
        onClick={resetForm}
        disabled={loadingEdit}
        // ARIA ATTRIBUTES:
        aria-disabled={loadingEdit}
        aria-label='RESET EDIT PROFILE FORM'
        >
            <RotateCcw aria-hidden='true' focusable='false'/>RESET FORM
        </Button>
      </div>
    </Stack>
        </div>
    </form>
  )
}
