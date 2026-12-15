import React from 'react'
import '../styles/componentsCss/Details.css'
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
import { dateDisplay } from '../util/dateFunctions';
import { Trash } from 'lucide-react';
//ProfilePanal Function Component
export default function ProfilePanal(//Export default ProfilePanal.js Function component
    {//PROPS PASSED FROM PARENT COMPONENT (Profile.js)
        currentUser,
        updateProfile,
        updatePassword,
        toggleEditProfile,
        toggleEditPassword,
        deleteProfile
    }
) {

    
    // Confirm before deleting the profile
  const handleDeleteProfile = () => {
    if (!deleteProfile) return
    const confirmDelete = window.confirm(
      'Delete your profile? This cannot be undone'
    )
    if (confirmDelete) deleteProfile()
  }

  //============JSX RENDERING=============
  return (
    <div id='profilePanal' role='region'>
        <Stack direction="horizontal" gap={3} id='panalHeaderStack'>
      <div className="p-2">
        <h4 className='panalHeading'>{currentUser.username}</h4>
      </div>
      <div className="p-2 ms-auto">
        <Button
        variant='warning'
        id='toggleEditProfileBtn'
        onClick={toggleEditProfile}
        type='button'
        // ARIA ATTRIBUTES:
        aria-label={updateProfile ? 'Hide Form' : 'EDIT PROFILE'}
        aria-pressed={updateProfile}
        >
            {updateProfile ? 'Close Form' : 'EDIT PROFILE'}
        </Button>
      </div>
      <div className="vr" />
      <div className="p-2">
        <Button
        variant='warning'
        id='toggleEditPswdBtn'
        onClick={toggleEditPassword}
        type='button'
        // ARIA ATTRIBUTES:
        aria-label={updatePassword ? 'Hide Form' : 'EDIT PASSWORD'}
        aria-pressed={updatePassword}
        >
            {updatePassword ? 'Hide Form' : 'EDIT PASSWORD'}
        </Button>
      </div>
    </Stack>
    <div id='userProfileBody'>
        <Stack gap={3} id='profileBodyStack1'>
      <div className="p-2" id='usernameBlock'>
        <span className='detailSpan'>
            <p className='detailLabel'>USERNAME</p>
            <p className='detailValue'>{currentUser.username}</p>
        </span>
      </div>
      <div className="p-2" id='contactDetailsBlock'>
        <h6 className='nestedDetailsLabel'>CONTACT DETAILS:</h6>
        <div className='detailsGroup'>
             <span className='detailSpan'>
            <p className='detailLabel'>EMAIL:</p>
            <p className='detailValue'>{currentUser.contactDetails.email}</p>
        </span>
         <span className='detailSpan'>
            <p className='detailLabel'>CONTACT NUMBER:</p>
            <p className='detailValue'>{currentUser.contactDetails.contactNumber}</p>
        </span>
        </div>
      </div>
      <div className="p-2" id='addressBlock'>
        <h6 className='nestedDetailsLabel'>ADDRESS:</h6>
        <div className='detailsGroup'>
             <span className='detailSpan'>
            <p className='detailLabel'>CITY:</p>
            <p className='detailValue'>{currentUser.address.city}</p>
        </span>
         <span className='detailSpan'>
            <p className='detailLabel'>PROVINCE:</p>
            <p className='detailValue'>{currentUser.address.province}</p>
        </span>
        </div>
      </div>
    </Stack>
    <Stack gap={3} id='profileBodyStack2'>
      <div className="p-2" id='fullNameBlock'>
        <h6 className='nestedDetailsLabel'>FULL NAME:</h6>
        <div className='detailsGroup'>
             <span className='detailSpan'>
            <p className='detailLabel'>FIRST NAME:</p>
            <p className='detailValue'>{currentUser.fullName.firstName}</p>
        </span>
         <span className='detailSpan'>
            <p className='detailLabel'>LAST NAME:</p>
            <p className='detailValue'>{currentUser.fullName.lastName}</p>
        </span>
        </div>
      </div>
      <div className="p-2">
         <span className='detailSpan'>
            <p className='detailLabel'>DATE OF BIRTH:</p>
            <p className='detailValue'>{dateDisplay(currentUser.dateOfBirth)}</p>
        </span>
      </div>
      <div className="p-2">
        <div className='nestedGroup'>
             <span className='detailSpan'>
            <p className='detailLabel'>ROLE:</p>
            <p className='detailValue'>{currentUser.role}</p>
        </span>
        {/* Button if currentUser is admin or moderator */}
        <Button
        variant='danger'
        id='clearStatusBtn'
        // onClick={}
        >
            CLEAR {/*status/role*/}
        </Button>
        </div>
      </div>
    </Stack>
    </div>
<Stack direction="horizontal" gap={3} id='panalFooterStack'>
      <div className="p-2"></div>
      <div className="p-2 ms-auto"></div>
      <div className="vr" style={{width: '2px'}} />
      <div className="p-2">
        <Button
        variant='danger'
        id='deleteProfileBtn'
        type='button'
        onClick={handleDeleteProfile}
        // ARIA ATTRIBUTES:
        >
            DELETE PROFILE<Trash aria-hidden='true' focusable='false'/>
        </Button>
      </div>
    </Stack>
    </div>
  )
}
