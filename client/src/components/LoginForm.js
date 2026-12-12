import React, { useMemo, useState } from 'react'
import '../styles/componentsCss/FormSetup.css'
import '../styles/componentsCss/LoginForm.css'
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
import { Eye, EyeOff } from 'lucide-react';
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
        <label className='loginLabel'>USERNAME:</label>
        <input
            className='input'
            id='loginUsername'
            required
            placeholder='USERNAME'
            autoComplete='username'
            name='username'
            value={userData.username}
            onChange={handleInputChange}
        />
      </div>
      {/* <div className="p-2"></div> */}
      {/* <div className="p-2"></div> */}
    </Stack>
      <Stack gap={3}>
      <div className="p-2" id='loginPswdBlock1'>
        <label className='loginLabel'>PASSWORD:</label>
        <div className='inputDiv'>
            <input
                className='input'
                id='loginPswd'
                name='password'
                value={userData.password}
                onChange={handleInputChange}
            />
            <Button 
            variant='warning'
            size='sm' 
            id='showLoginPswd' 
            onClick={() => setShowPswd((prev) => !prev)}
            type='button'
            >
                {showPswd ? (
                    <>
                        <EyeOff size={32}/>
                    </>
                ): (
                    <Eye size={32}/>
                )}
            </Button>

        </div>
      </div>
      <div className="p-2" id='loginPswdBlock2'>Second item</div>
      <div className="p-2" id='loginPswdBlock3'>Third item</div>
    </Stack>
       </div>
       <div>
        <Button 
        variant='light'
        id='loginBtn'>
            {loading ? '...submitting' : 'login'}
        </Button>
       </div>
       

    </form>
  )
}
