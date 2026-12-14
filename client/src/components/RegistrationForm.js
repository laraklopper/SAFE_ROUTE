// RegistrationForm.js
import React, { useState } from 'react'
// IMPORT CSS STYLESHEETS
import '../styles/componentsCss/RegistrationForm.css'
import '../styles/componentsCss/FormSetup.css'
// IMPORT BOOTSTRAP COMPONENTS
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
// import { RequiredMark } from '../util/formUtil';
import { Asterisk, Eye, EyeOff, RotateCcw } from 'lucide-react';
import { PROVINCES, USER_MIN_AGE } from '../util/formUtil';

export default function RegistrationForm(
    {
        newUserData,
        setNewUserData,
        addUser,
        clearForm,
        loading
    }
) {
    const [showPswd, setShowPswd] = useState(false)
    const [pswdMsg, setPswdMsg] = useState(false)
    const [contactMsg, setContactMsg] = useState(false)
    // Latest date allowed in the date picker (users must be at least USER_MIN_AGE)
    const maxDob = (() => {
        const d = new Date()
        d.setFullYear(d.getFullYear() - USER_MIN_AGE)
        return d.toISOString().split('T')[0]
    })()

    const handleRegistration = (e) => {
        e.preventDefault()
        addUser?.()
    }

    const handleInputChange = (event) => {
        const { name, type, checked } = event.target;// Get the input name from the changed field
        const value = type === 'checkbox' ? checked : event.target.value;// Checkboxes store true/false
        if (name.includes('.')) {// Check if the input name represents a nested object field
            const [parent, field] = name.split('.');// Split the field name into parent and child keys
            setNewUserData((prevState) => ({// Update nested state without removing existing nested values
                ...prevState,
                [parent]: {// Update the parent object, such as fullName or address
                    ...prevState[parent],
                    [field]: value// Update only the specific nested field
                }
            }))
        } else {
            // Update normal top-level fields
            setNewUserData((prev) => ({  // Example: username, dateOfBirth, password
                ...prev,
                [name]: value
            }))
        }
    };


    //============JSX RENDERING===========================
    return (
        <form id='registrationForm' method='POST' onSubmit={handleRegistration} aria-busy={loading} aria-labelledby='formTitle'>
            <p className='visually-hidden' id='formTitle'>Registration form</p>
            <div id='formHeadingBlock'>
                <h3 id='formHeading'>SIGN UP</h3>
            </div>
            {/* ====INPUT======== */}
            <div id='registrationInput'>
                {/* GROUP 1 */}
                <fieldset id='regisGroup1'>
                    <legend>Basic user details</legend>
                    {/* STACK 1 */}
                    <Stack gap={3} id='regisStack1'>
                        <div className="p-2" id='regisUsenameBlock'>
                            <label className='regisLabel' htmlFor='regisUsername'>USERNAME:</label>
                            <div className='inputDiv'>
                                <input
                                    className='input'
                                    id='regisUsername'
                                    required
                                    minLength={2}
                                    maxLength={50}
                                    placeholder='USERNAME'
                                    autoComplete='username'
                                    name='username'
                                    value={newUserData.username}
                                    onChange={handleInputChange}
                                    // ARIA ATTRIBUTES:
                                    // aria-label=''
                                    aria-required='true'
                                />
                                <small><Asterisk color='#C22419' fontWeight={700} size={12} aria-hidden='true' focusable='false' /></small>
                            </div>
                        </div>
                        <div className="p-2" id='regisFullNameBlock'>
                            <label className='regisLabel'>FULL NAME:</label>
                            <div className='inputDiv'>
                                {/* FIRST NAME:  value={newUserData.fullName.firstName} */}
                                <label className='regisLabel' htmlFor='regisFirstName' hidden>FIRST NAME:</label>
                                <input
                                    className='input'
                                    id='regisFirstName'
                                    placeholder='FIRST NAME'
                                    name='fullName.firstName'
                                    value={newUserData.fullName.firstName}
                                    onChange={handleInputChange}
                                    required
                                    minLength={2}
                                    maxLength={50}
                                    autoComplete='given-name'
                                    // ARIA ATTRIBUTES:
                                    // aria-label=''
                                    aria-required='true'
                                />
                                <small><Asterisk color='#C22419' fontWeight={700} size={12} aria-hidden='true' focusable='false' /></small>
                            </div>
                            <div className='inputDiv'>
                                {/* LAST NAME:  value={newUserData.fullName.lastName} */}
                                <label className='regisLabel' htmlFor='regisLastName' hidden>LAST NAME:</label>
                                <input
                                    className='input'
                                    required
                                    id='regisLastName'
                                    minLength={3}
                                    maxLength={50}
                                    placeholder='LAST NAME'
                                    autoComplete='family-name'
                                    name='fullName.lastName'
                                    value={newUserData.fullName.lastName}
                                    onChange={handleInputChange}
                                    // ARIA ATTRIBUTES:
                                    // aria-label=''
                                    aria-required='true'
                                />
                                <small><Asterisk color='#C22419' fontWeight={700} size={12} aria-hidden='true' focusable='false' /></small>
                            </div>
                        </div>
                        <div className="p-2" id='regisDOBBlock'>
                            {/* DATE OF BIRTH: value={newUserData.dateOfBirth} */}
                            <label className='regisLabel' htmlFor='regisDOB'>DATE OF BIRTH:</label>
                            <div className='inputDiv'>
                                <input
                                    type='date'
                                    className='input'
                                    id='regisDOB'
                                    required
                                    max={maxDob}
                                    autoComplete='bday'
                                    name='dateOfBirth'
                                    value={newUserData.dateOfBirth}
                                    onChange={handleInputChange}
                                    // ARIA ATTRIBUTES:
                                    // aria-label=''
                                    aria-required='true'
                                />
                                <small><Asterisk color='#C22419' fontWeight={700} size={12} aria-hidden='true' focusable='false' /></small>
                            </div>
                        </div>
                    </Stack>
                </fieldset>
                {/* GROUP 2: CONTACT DETAILS*/}
                <fieldset id='regisGroup2'>
                    <legend>CONTACT DETAIL</legend>
                    {/* STACK 2 */}
                    <Stack gap={3} id='regisStack2'>
                        <div className="p-2" id='regisContactBlock1'>
                            {/* EMAIL: value={newUserData.contactDetails.email} */}
                            <div className='inputDiv'>
                                <label className='regisLabel' htmlFor='regisEmail'>EMAIL:</label>
                                <input
                                    className='input'
                                    id='regisEmail'
                                    required
                                    type='email'
                                    autoComplete='email'
                                    placeholder='EMAIL'
                                    name='contactDetails.email'
                                    value={newUserData.contactDetails.email}
                                    onChange={handleInputChange}
                                    onFocus={() => setContactMsg(true)}
                                    onBlur={() => setContactMsg(false)}
                                    // ARIA ATTRIBUTES:
                                    // aria-label=''
                                    aria-required='true'
                                />
                                <small><Asterisk color='#C22419' fontWeight={700} size={12} aria-hidden='true' focusable='false' /></small>
                            </div>
                        </div>
                        <div className="p-2" id='regisContactBlock2'>
                            {/* CONTACT NUMBER: value={newUserData.contactDetails.contactNumber} */}
                            <div className='inputDiv'>
                                <label className='regisLabel' htmlFor='regisContactNum'>CONTACT NUMBER:</label>
                                <input
                                    className='input'
                                    id='regisContactNum'
                                    type='tel'
                                    autoComplete='tel'
                                    required
                                    placeholder='0821234567'
                                    pattern='(\+27|0)[6-8][0-9]{8}'
                                    title='South African mobile number, e.g. 0821234567 or +27821234567'
                                    name='contactDetails.contactNumber'
                                    value={newUserData.contactDetails.contactNumber}
                                    onChange={handleInputChange}
                                    onFocus={() => setContactMsg(true)}
                                    onBlur={() => setContactMsg(false)}
                                    // ARIA ATTRIBUTES
                                    // aria-label=''
                                    aria-required='true'
                                />
                                <small><Asterisk color='#C22419' fontWeight={700} size={12} aria-hidden='true' focusable='false' /></small>
                            </div>
                        </div>
                        {contactMsg && (
                            <div className="p-2" id='regContactMsg'>
                                <p className='inputMsg'>WE WILL NEVER SHARE YOUR CONTACT DETAILS</p>
                            </div>
                        )}
                    </Stack>
                </fieldset>
                {/* GROUP 3 */}
                <fieldset id='regisGroup3'>
                    {/* STACK 3 */}
                    <Stack gap={3} id='regisStack3'>
                        <div className="p-2" id='regisAddBlock1'>
                            {/* CITY/TOWN: value={newUserData.address.city} */}
                            <label className='regisLabel' htmlFor='regisCityInput'>CITY/TOWN:</label>
                            <div className='inputDiv'>
                                <input
                                    className='input'
                                    id='regisCityInput'
                                    required
                                    autoComplete='address-level2'
                                    placeholder='CITY/TOWN'
                                    name='address.city'
                                    value={newUserData.address.city}
                                    onChange={handleInputChange}
                                    // ARIA ATTRIBUTES:
                                    // aria-label=''
                                    aria-required='true'
                                />
                                <small><Asterisk color='#C22419' fontWeight={700} size={12} aria-hidden='true' focusable='false' /></small>
                            </div>
                        </div>
                        <div className="p-2" id='regisAddBlock2'>
                            {/* PROVINCE
                            select:value={newUserData.address.province}
                            option: value={prov}*/}
                            <label className='regisLabel' htmlFor='regisProvince'>PROVINCE:</label>
                            <div className='inputDiv'>
                                <select
                                    className='input'
                                    id='regisProvince'
                                    required
                                    name='address.province'
                                    value={newUserData.address.province}
                                    onChange={handleInputChange}
                                    // ARIA ATTRIBUTES:
                                    // aria-label=''
                                    aria-required='true'
                                >
                                    <option value={''}>SELECT</option>
                                    {PROVINCES.map((prov) => (
                                        <option key={prov} value={prov}>{prov}</option>
                                    ))}
                                </select>
                                <small><Asterisk color='#C22419' fontWeight={700} size={12} aria-hidden='true' focusable='false' /></small>
                            </div>
                        </div>
                    </Stack>
                </fieldset>
                {/* GROUP 4:PASSWORD */}
                <fieldset id='regisGroup4'>
                    {/* STACK 4 */}
                    <Stack gap={3} direction="horizontal" id='regisStack4'>
                        <div className="p-2" id='regisPasswordBlock'>
                            <div className='inputDiv'>
                                <label className='regisLabel' htmlFor='regisPassword'>PASSWORD:</label>
                                <input
                                    className='input'
                                    type={showPswd ? 'text' : 'password'}
                                    id='regisPassword'
                                    required
                                    minLength={8}
                                    autoComplete='new-password'
                                    placeholder='PASSWORD'
                                    name='password'
                                    value={newUserData.password}
                                    onChange={handleInputChange}
                                    onFocus={() => setPswdMsg(true)}
                                    onBlur={() => setPswdMsg(false)}
                                    // ARIA ATTRIBUTES:
                                    // aria-label=''
                                />
                                <small><Asterisk color='#C22419' fontWeight={700} size={12} aria-hidden='true' focusable='false' /></small>
                                <Button
                                    variant='warning'
                                    id='showRegisPswdBtn'
                                    type='button'
                                    onClick={() => setShowPswd((prev) => !prev)}
                                    size='sm'
                                    // ARIA ATTRIBUTES:
                                    aria-label={showPswd ? 'Hide password' : 'Show password'}
                                    aria-pressed={showPswd}
                                    aria-controls='regisPassword'
                                >
                                    {showPswd ? <EyeOff aria-hidden='true' /> : <Eye aria-hidden='true' />}
                                </Button>
                            </div>
                            <p className='inputMsg'>PASSWORD MUST BE AT LEAST 8 CHARACTERS LONG AND <br/>CONTAIN AT LEAST ONE SPECIAL CHARACTER.</p>
                        </div>
                        <div className="p-2 "></div>
                        {pswdMsg && (
                            <div className="p-2 ms-auto">
                                <p className='inputMsg'>WE WILL NEVER SHARE YOUR PASSWORD</p>
                            </div>
                        )}
                    </Stack>
                </fieldset>
                {/* GROUP 5 */}
                <div id='regisGroup5'>
                    {/* STACK 5 */}
                    <Stack direction="horizontal" gap={3} id='regisStack5'>
                        <div className="p-2" id='regisCheckbox'>
                            <label className='regisLabel' htmlFor='regisAdminConsent'><u>I CONSENT TO ADMIN USERS SEEING MY DETAILS:</u></label>
                            <div id='checkBoxDiv'>
                                <input
                                    type='checkbox'
                                    id='regisAdminConsent'
                                    required
                                    aria-required='true'
                                    name='adminDataConsent'
                                    checked={newUserData.adminDataConsent}
                                    onChange={handleInputChange}
                                />
                                <small><Asterisk color='#C22419' fontWeight={700} size={12} aria-hidden='true' focusable='false' /></small>
                            </div>
                        </div>
                        <div className="p-2 ms-auto"/>
                        <div className="p-2" id='mainRegisRoleBlock' hidden>
                        {/* EVERY USER REGISTERS AS A COMMUTER (set by the server).
                        Eligible users are offered moderator/admin later on the Notifications page */}
                            <label className='regisLabel' htmlFor='regisRole'>ROLE:</label>
                            <input
                            className='input'
                            id='regisRole'
                            readOnly
                            value={String(newUserData.role || 'commuter').toUpperCase()}/>
                        </div>
                    </Stack>
                </div>
            </div>
            {/* =======END OF INPUT============ */}
            {/* GROUP 6 */}
            <div id='regisGroup6'>
                <Stack direction="horizontal" gap={3} id='regisStack6'>
                    <div className="p-2">
                        <p className='infoMsg'>
                            <Asterisk color='#C22419' fontWeight={700} size={12} aria-hidden='true' focusable='false' /> <small>Indicates required information</small>
                        </p>
                    </div>
                    <div className="p-2 ms-auto">
                        <Button
                            variant='light'
                            id='regisBtn'
                            type='submit'
                            disabled={loading}
                            // ARIA ATTRIBUTES:
                            aria-label={loading ? 'Submitting' : 'REGISTER'}
                            aria-disabled={loading}
                            aria-busy={loading}
                        >
                            {loading ? 'Submitting' : 'REGISTER'}
                        </Button>
                    </div>
                    <div className="vr" />
                    <div className="p-2">
                        <Button
                            variant='danger'
                            id='clearFormBtn'
                            type='button'
                            onClick={() => {
                                setShowPswd(false)
                                clearForm?.()
                            }}
                            disabled={loading}
                            // ARIA ATTRIBUTES:
                            aria-disabled={loading}
                        >
                            <RotateCcw fontWeight={700} aria-hidden='true' focusable='false'/> CLEAR FORM
                        </Button>
                    </div>
                </Stack>
            </div>
        </form>
    )
}
