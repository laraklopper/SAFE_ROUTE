import React, { useState } from 'react'
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
import { Eye, EyeOff } from 'lucide-react';
export default function LoginForm(
    {
        userData,
        setUserData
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
  return (
    <form id='loginForm'>
       <div>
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
            /><Button 
            size='sm' 
            id='showLoginPswd' onClick={() => setShowPswd((prev) => !prev)}>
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

    </form>
  )
}
