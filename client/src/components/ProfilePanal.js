import React from 'react'
import '../styles/componentsCss/Details.css'
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
export default function ProfilePanal(
    {
        currentUser,
        updateProfile,
        updatePassword,
        toggleEditProfile,
        toggleEditPassword
    }
) {
  return (
    <div id='profilePanal' role='region'>
        <Stack direction="horizontal" gap={3} id='panalHeaderStack'>
      <div className="p-2">
        <h4>{currentUser.username}</h4>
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
            {updateProfile ? 'Hide Form' : 'EDIT PROFILE'}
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
      <div className="p-2">
        <span className='detailSpan'>
            <p className='detailLabel'>USERNAME</p>
            <p className='detailValue'>{currentUser.username}</p>
        </span>
      </div>
      <div className="p-2">
        <h6 className='nestedDetailsLabel'>CONTACT DETAILS:</h6>
        <div className='detailsGroup'>
             <span className='detailSpan'>
            <p className='detailLabel'>EMAIL:</p>
            <p className='detailValue'></p>
        </span>
         <span className='detailSpan'>
            <p className='detailLabel'>CONTACT NUMBER:</p>
            <p className='detailValue'></p>
        </span>
        </div>
      </div>
      <div className="p-2">
        <h6 className='nestedDetailsLabel'>ADDRESS:</h6>
        <div className='detailsGroup'>
             <span className='detailSpan'>
            <p className='detailLabel'>EMAIL:</p>
            <p className='detailValue'></p>
        </span>
         <span className='detailSpan'>
            <p className='detailLabel'>CONTACT NUMBER:</p>
            <p className='detailValue'></p>
        </span>
        </div>
      </div>
    </Stack>
    <Stack gap={3} id='profileBodyStack2'>
      <div className="p-2">
        <h6 className='nestedDetailLabel'>FULL NAME:</h6>
        <div className='detailsGroup'>
             <span className='detailSpan'>
            <p className='detailLabel'>FIRST NAME:</p>
            <p className='detailValue'></p>
        </span>
         <span className='detailSpan'>
            <p className='detailLabel'>LAST NAME:</p>
            <p className='detailValue'></p>
        </span>
        </div>
      </div>
      <div className="p-2">
         <span className='detailSpan'>
            <p className='detailLabel'>DATE OF BIRTH:</p>
            <p className='detailValue'></p>
        </span>
      </div>
      <div className="p-2">
        <div>
             <span className='detailSpan'>
            <p className='detailLabel'></p>
            <p className='detailValue'></p>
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
      <div className="p-2">First item</div>
      <div className="p-2 ms-auto">Second item</div>
      <div className="vr" />
      <div className="p-2">Third item</div>
    </Stack>
    </div>
  )
}
