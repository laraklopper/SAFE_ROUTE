import React from 'react'
import '../styles/componentsCss/EditProfileForm.css'
import '../styles/componentsCss/FormSetup.css'
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
import { RotateCcw } from 'lucide-react';

export default function EditProfile(
    {currentUser}
) {
  return (
    <form id='editProfileForm'>
        <div id='formHeadingBlock'>
            <h3 id='formHeaing'>EDIT PROFILE:</h3>
        </div>
        <div id='editProfileInput'>
            <fieldset id='editProfileGroup1'>
                <legend>Basic User Details</legend>
                {/* STACK 1 */}
                <Stack direction="horizontal" gap={3}>
      <div className="p-2">
        <label className='editUserLabel'>EDIT USERNAME</label>
      </div>
      <div className="p-2 ms-auto">Second item</div>
      <div className="p-2">Third item</div>
    </Stack>
    {/* STACK 2 */}
<Stack direction="horizontal" gap={3}>
      <div className="p-2" id='editFullNameBlock'>
        <label className='editUserLabel'>EDIT FULL NAME:</label>
        <div className='inputDiv'>
            <label className='editUserLabel'>EDIT FIRST NAME:</label>
            <input
                className='input'
                // id=''
                // name=''
                value={currentUser.fullName.firstName || 'FIRST NAME'}
                // onChange={}
                // ARIA ATTRIBUTES:
            />
        </div>
        <div className='inputDiv'>
            <label className='editUserLabel'>EDIT LAST NAME:</label>
            <input
                className='input'
                // id=''
                // name=''
                value={currentUser.fullName.lastName || 'LAST NAME'}
                // onChange={}
                // ARIA ATTRIBUTES:
            />
        </div>
      </div>
      <div className="p-2 ms-auto">Second item</div>
      <div className="p-2">Third item</div>
    </Stack>

            </fieldset>
            {/* GROUP 2 */}
            <fieldset>
                
            </fieldset>

        </div>
        <div>
            <Stack direction="horizontal" gap={3}>
      <div className="p-2"/>
      <div className="p-2 ms-auto">
        <Button
        variant='light'
        id='editProfileBtn'
        >
            EDIT PROFILE
        </Button>
      </div>
      <div className="vr" />
      <div className="p-2">
        <Button
        variant='danger'
        id='clearFormBtn'>
            <RotateCcw aria-hidden='true' focusable='false'/>RESET FORM
        </Button>
      </div>
    </Stack>
        </div>
    </form>
  )
}
