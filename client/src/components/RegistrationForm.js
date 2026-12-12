import React from 'react'
import '../styles/componentsCss/RegistrationForm.css'
import '../'
export default function RegistrationForm() {
  return (
    <form id='registrationForm'>
        <div id='formHeadingBlock'>
            <h3 id='formHeading'>SIGN UP</h3>
        </div>
        <div>
            <fieldset>
                <legend>Basic user details</legend>
            </fieldset>
        </div>
    </form>
  )
}
