import React, { useState } from 'react'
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
  return (
    <form id='loginForm' method='POST' aria-busy={loading} onSubmit={handleSubmit}>
        <div>
            <h3>LOGIN</h3>
        </div>
       <div id='loginInput'>
        <Stack gap={3}>
      <div className="p-2">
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
      <div className="p-2">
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
            size='sm' 
            id='showLoginPswd' 
            onClick={() => setShowPswd((prev) => !prev)}
            type='button'
            >
                {showPswd ? (
                    <>
                        <EyeOff/>
                    </>
                ): (
                    <Eye/>
                )}
            </Button>

        </div>
      </div>
      <div className="p-2">Second item</div>
      <div className="p-2">Third item</div>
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
