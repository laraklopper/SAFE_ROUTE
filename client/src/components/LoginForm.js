// LoginForm.js
import React, { useMemo, useState } from 'react'
import '../styles/componentsCss/FormSetup.css'
import '../styles/componentsCss/LoginForm.css'
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
import { Eye, EyeOff, Bug } from 'lucide-react';
export default function LoginForm(
    {
        userData,
        setUserData,
        submitLogin,
        loading
    }
) {
    const [showPswd, setShowPswd] = useState(false)
    const [usernameMsg, setUsernameMsg] = useState(false)// State to control display of username help message
    const [passwordMsg, setPasswordMsg] = useState(false)// State to control display of password help message
    const [touched, setTouched] = useState({// State to track if fields have been touched for validation purposes
        username: false,
        password: false
    })


    // Checks if username is empty
    const usernameEmpty = useMemo( // Memorises the validation result until userData.username changes
        () => !String (userData.username || '').trim(),// Returns true if username is empty, missing, or only contains spaces
        [userData.username] // Recalculate only when the username value changes
    )

    // Checks if password is empty
    const passwordEmpty = useMemo(// Memorises the validation result until userData.password changes
        () => !String (userData.password || '').trim(),// Returns true if password is empty, missing, or only contains spaces
        [userData.password]// Recalculate only when the password value changes
    )

     // Only show validation errors AFTER field was touched
    const showUsernameError = touched.username && usernameEmpty;// Show username error only after field was touched
    const showPasswordError = touched.password && passwordEmpty;// Show password error only after field was touched
    
    //=================EVENT LISTENERS===================
    const handleInputChange = (e) => {
        const {name, value} = e.target;
        setUserData((prev) => ({
            ...prev,
            [name] : value
        }))
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        setTouched({ username: true, password: true })// Reveal inline errors for any empty field
        submitLogin()
    }

    // ========= IDs USED BY aria-labelledby / aria-describedby =========
    // Keeps ARIA references stable and readable
    const formTitleId = 'loginFormTitle';
    const usernameHelpId = 'loginUsernameHelp';
    const passwordHelpId = 'loginPasswordHelp';
    // error IDs (for aria-describedby)
    const usernameErrorId = 'loginUsernameError';
    const passwordErrorId = 'loginPasswordError';

    //===========JSX RENDERING===============
  return (
    <form id='loginForm' method='POST' aria-busy={loading} onSubmit={handleSubmit} aria-labelledby={formTitleId}>
    {/* ------------Screen Reader Title------------ */}
            <p className='visually-hidden' id={formTitleId}>LOGIN FORM</p>
        <div id='formHeadingBlock'>
            <h3 id='formHeading'>LOGIN</h3>
        </div>
       <div id='loginInput'>
        <Stack gap={3} id='loginStack1'>
      <div className="p-2" id='loginUsernameBlock1'>
        <label className='loginLabel' htmlFor='loginUsername'>USERNAME:</label>
        <input
            className='input'
            id='loginUsername'
            required
            placeholder='USERNAME'
            autoComplete='username'
            name='username'
            value={userData.username}
            onChange={handleInputChange}
            onFocus={() => setUsernameMsg(true)}
                            onBlur={() => {
                                setUsernameMsg(false)
                                setTouched((prev)=> ({...prev, username: true}))}}
                            // ARIA ATTRIBUTES:
                            aria-required="true"
                            aria-invalid={showUsernameError ? 'true' : 'false'}
                            aria-describedby={[
                                usernameMsg ? usernameHelpId : null,
                                showUsernameError ? usernameErrorId : null,
                            ]
                                .filter(Boolean)
                                .join(' ')}
                            inputMode="text"
        />
      </div>
      {/* Username error message */}
                    {showUsernameError && (
                        <div className="p-2" id={usernameErrorId} aria-live='assertive'>
                            <p className='loginErrorMessage'><Bug size={20} fontWeight={900} aria-hidden='true' focusable='false'/>Username is required</p>
                        </div>
                    )}
       {/* Username help message */}
                    {usernameMsg && (
                        <div className="p-2" id={usernameHelpId} aria-live='polite'>
                            <p className='loginHelpMessage'>Enter your username</p>
                        </div>
                    )}
    </Stack>
    {/* STACK 2: */}
      <Stack gap={3} id='loginStack2'>
      <div className="p-2" id='loginPswdBlock1'>
      {/* PASSWORD: value */}
        <label className='loginLabel' htmlFor='loginPswd'>PASSWORD:</label>
        <div className='inputDiv'>
            <input
                className='input'
                id='loginPswd'
                type={showPswd ? 'text' : 'password'}
                required
                autoComplete='current-password'
                placeholder='PASSWORD'
                name='password'
                value={userData.password}
                onChange={handleInputChange}
                 onFocus={() => setPasswordMsg(true)}
                            onBlur={() => {
                                setPasswordMsg(false)
                                setTouched((prev) => ({...prev, password: true}))
                            }}
                            // ARIA ATTRIBUTES:
                            aria-required="true"
                            aria-invalid={showPasswordError ? 'true' : 'false'}
                            aria-describedby={[
                                passwordMsg ? passwordHelpId : null,
                                showPasswordError ? passwordErrorId : null,
                            ]
                                .filter(Boolean)
                                .join(' ')}
            />
            <Button 
            variant='warning'
            size='sm' 
            id='showLoginPswd' 
            onClick={() => setShowPswd((prev) => !prev)}
            type='button'
            aria-label={showPswd ? 'Hide password' : 'Show password'}
            aria-pressed={showPswd}
            aria-controls='loginPswd'
            >
                {showPswd ? (
                    <>
                        <EyeOff size={20} fontWeight={900} aria-hidden='true' focusable='false'/>
                    </>
                ): (
                    <Eye size={20} fontWeight={900} aria-hidden='true' focusable='false'/>
                )}
            </Button>
        </div>
      </div>
      {/* password error message */}
        {showPasswordError && (
            <div id={passwordErrorId} aria-live='assertive'>
                <p className='loginErrorMessage'>
                    <Bug size={20} fontWeight={900} aria-hidden='true' focusable='false'/>Password is required</p>
            </div>
        )}
        {/* password help message */}
        {passwordMsg && (
            <div className="p-2" id={passwordHelpId} aria-live='polite' style={{textAlign: 'center'}}>
                <p className='loginHelpMessage'>We will never share your password</p>
            </div>
        )}
    </Stack>
       </div>
       <div>
        <Button 
        variant='light'
        id='loginBtn'
        disabled={loading}
        type='submit'
        >
            {loading ? '...submitting' : 'login'}
        </Button>
       </div>
       

    </form>
  )
}
