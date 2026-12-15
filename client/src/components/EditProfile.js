import React from 'react'
import '../styles/componentsCss/EditProfileForm.css'
import '../styles/componentsCss/FormSetup.css'
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';

export default function EditProfile() {
  return (
    <form id='editProfileForm'>
        <div id='formHeadingBlock'>
            <h3 id='formHeaing'>EDIT PROFILE</h3>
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
      <div className="p-2">First item</div>
      <div className="p-2 ms-auto">Second item</div>
      <div className="p-2">Third item</div>
    </Stack>

            </fieldset>

        </div>
    </form>
  )
}
