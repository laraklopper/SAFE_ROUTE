import React from 'react'
import '../styles/componentsCss/RegistrationForm.css'
import Stack from 'react-bootstrap/Stack';

export default function RegistrationForm() {
  return (
    <form id='registrationForm'>
        <div id='formHeadingBlock'>
            <h3 id='formHeading'>SIGN UP</h3>
        </div>
        {/* ====INPUT======== */}
        <div id='registrationInput'>
            <fieldset id='regisGroup1'>
                <legend>Basic user details</legend>
                <Stack gap={3} id='regisStack1'>
      <div className="p-2" id='regisUsenameBlock'>
        <label className='regisLabel'>USERNAME:</label>
        <div className='inputDiv'>
            <input
                className='input'
                // name=''
                // value={}
            />
            
        </div>
      </div>
      <div className="p-2">Second item</div>
      <div className="p-2">Third item</div>
    </Stack>
            </fieldset>
        </div>
    </form>
  )
}
