import React, { useState } from 'react'
import '../styles/componentsCss/EditPswdForm.css'
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
import { Eye, EyeOff } from 'lucide-react';
export default function EditPassword() {
    const [showCurrPswd, setShowCurrPswd] = useState(false)
    const [currentPswd, setCurrentPswd] = useState('')
    const [newPassword, setNewPassword] = useState('')

    const [showNewPswd, setShowNewPswd] = useState(false)
  return (
    <form id='editPswdForm' method='PATCH'>
        <div>
            <h3>EDIT PASSWORD:</h3>
        </div>
        <div id='editPasswordInput'>
         <Stack gap={3}>
      <div className="p-2">
        <label>CURRENT PASSWORD:</label>
        <div className='inputDiv'>
            <input
                className='input'
                type={showCurrPswd ? 'text' : 'password'}
                placeholder='CURRENT PASSWORD'
                name='currentPswd'
                value={currentPswd}
                onChange={(e) => setCurrentPswd(e.target.value)}
            />
            <Button
            variant='warning'
            id='showPswdBtn'
            onClick={() => setShowCurrPswd((prev) => !prev)}
            >
            {showCurrPswd ? (
                <>
                    <EyeOff/>
                </>
            ): (
                <>
<Eye/>
                </>
            )}
                
            </Button>
        </div>
      </div>
      <div className="p-2">Second item</div>
      <div className="p-2">Third item</div>
    </Stack>
 <Stack gap={3}>
      <div className="p-2">
        <label className='editPswdLabel'>NEW PASSWORD:</label>
        <div className='inputDiv'>
            <input
            className='input'
            type={showNewPswd ? 'text' : 'password'}
            name='newPassword'
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            />
            <Button
            variant='warning'
            id='showPswdBtn2'
            onClick={() => setShowNewPswd((prev) => !prev)}
            >
     {showNewPswd ? (
                <>
                    <EyeOff/>
                </>
            ): (
                <>
<Eye/>
                </>
            )}
            </Button>
        </div>
      </div>
      <div className="p-2">Second item</div>
      <div className="p-2">Third item</div>
    </Stack>
        </div>
         <Stack gap={3}>
      <div className="p-2">First item</div>
      <div className="p-2">Second item</div>
      <div className="p-2">Third item</div>
    </Stack>
    </form>
  )
}
