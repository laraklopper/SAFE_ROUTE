import React, { useCallback, useState } from 'react'
import '../styles/componentsCss/EditPswdForm.css'
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
import { Eye, EyeOff, RotateCcw } from 'lucide-react';
import { API_URL, readJson } from '../util/api';
import { PASSWORD_REGEX } from '../util/formUtil';
export default function EditPassword(
    {//PROPS PASSED FROM PARENT COMPONENT(Profile.js)
        setError,
        onSuccess// Optional: called after the password is changed (e.g. close the panel)
    }
) {
    const [currentPswd, setCurrentPswd] = useState('')
    const [showCurrPswd, setShowCurrPswd] = useState(false)
    const [newPassword, setNewPassword] = useState('')
    const [showNewPswd, setShowNewPswd] = useState(false)
    
    const [pswdMsg, setPswdMsg] = useState(false)
    // Tracks whether the password update request is in progress.
    const [loading, setLoading] = useState(false)// Used to disable buttons and display a loading message while saving.


    // Same rule as the server's checkPassword middleware: 8+ characters and one special character
    const isStrongPassword = (pwd) => PASSWORD_REGEX.test(String(pwd || ''))
     //Function to reset editPassword form
    const resetForm = useCallback(() => {
        const confirmReset = window.confirm(
            "Are you sure you want to clear the form?"
        )
        if (!confirmReset) return;// If user cancels, exit the function
        setCurrentPswd('');
        setNewPassword('')
        setError?.(null)
    },[setError])

    //===========REQUESTS/CALLBACKS=================
    const editPswd = useCallback(async (e) => {
        e.preventDefault()//Prevent default form submission
        setLoading(true)
        setError?.(null)
        try {
              if (!currentPswd || !newPassword) {
                const msg = 'Both current and new passwords are required.';
                setError?.(msg);// Set the error state to display the error in the UI
                alert(msg);// Alert the user of the error
                return;// Exit the function early
            }
              if (newPassword === currentPswd) {
                const msg = 'New password must be different from the current password.';// Error message
                setError?.(msg);// Set the error state to display the error in the UI
                alert(msg);// Alert user of error
                return;// Exit the function early
            }
              if (!isStrongPassword(newPassword)) {
                const msg = //Message for weak password
                    'New password must be at least 8 characters long and include at least one special character.';
                setError?.(msg);// Set the error state to display the error in the UI
                alert(msg);// Alert user of error
                return;// Exit the function early
            }
            const token = localStorage.getItem('token')
            if (!token) {
                const msg = 'User is not authenticated. Please log in again.'
                setError?.(msg)
                alert(msg)
                return
            }
            const response = await fetch (`${API_URL}/users/editPassword`,{
                method: 'PATCH',//HTTP request method
                mode: 'cors',// Enable Cross-origin resource sharing
                headers: {
                    'Content-Type': 'application/json',// Specify the Content-Type in the request payload
                    'Authorization': `Bearer ${token}`,// Attach JWT token for authorization
                },
                body: JSON.stringify({// Convert the password data to a JSON string
                    currentPassword: currentPswd,// Server expects 'currentPassword'
                    newPassword
                })
            })
            const data = await readJson(response);// Safely parse the JSON response (avoid crash if server returns non-JSON)
              if (!response.ok) {
                const errorMessage = data.message || 'Failed to change password.';
                setError?.(errorMessage);// Set the error state to display the error in the UI
                alert(errorMessage);// Alert user of error
                return;// Exit the function early
            }

            // Clear form fields directly — avoids the window.confirm in resetForm
            setCurrentPswd('');
            setNewPassword('');
            setError?.(null);//Clear any previous error messages
            setShowCurrPswd(false);
            setShowNewPswd(false);
            console.log('[SUCCESS: EditPassword.js] Password successfully changed');
            alert(data.message || 'Password changed successfully.');
            onSuccess?.();// Let the parent close the panel
        } catch (error) {
            const msg = error?.message || 'An error occurred while changing the password.';
            setError?.(msg);
            console.error('[ERROR: EditPasswordForm.js, editPassword]', msg);
            alert('Error changing password');// Alert user of error
        }finally{
            setLoading(false)
        }
    },[currentPswd, newPassword, setError, onSuccess])
    //====================================
  return (
    <form id='editPswdForm' method='PATCH' onSubmit={editPswd} aria-busy={loading} aria-labelledby='formHeading'>
        <div id='formHeadingBlock'>
            <h3 id='formHeading'>EDIT PASSWORD:</h3>
        </div>
        <div id='editPasswordInput'>
        {/* STACK 1 */}
         <Stack gap={3} id='editPswdStack1'>
      <div className="p-2" id='currentPswdBlock1'>
        <label className='editPswdLabel'>CURRENT PASSWORD:</label>
        <div className='inputDiv'>
            <input
                className='input'
                type={showCurrPswd ? 'text' : 'password'}
                placeholder='CURRENT PASSWORD'
                required
                autoComplete='current-password'
                name='currentPswd'
                value={currentPswd}
                onChange={(e) => setCurrentPswd(e.target.value)}
                onFocus={() => setPswdMsg(true)}
                onBlur={() => setPswdMsg(false)}
                // ARIA ATTRIBUTES:
                // aria-label=''
                aria-required='true'
            />
            <Button
            variant='warning'
            id='showPswdBtn'
            onClick={() => setShowCurrPswd((prev) => !prev)}
            aria-label={showCurrPswd ? 'Hide Password': 'Show Password'}
            aria-pressed={showCurrPswd}
            aria-expanded={showCurrPswd}
            // aria-controls=''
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
      {/* Error message */}
      {/* <div className="p-2" id='currentPswdError'></div> */}
        </Stack>
        {/* STACK 2 */}
        <Stack gap={3} id='editPswdStack2'>
        <div className="p-2" id='editNewPswdBlock1'>
            <label className='editPswdLabel'>NEW PASSWORD:</label>
            <div className='inputDiv'>
                <input
                className='input'
                placeholder='NEW PASSWORD'
                required
                minLength={8}
                autoComplete='new-password'
                type={showNewPswd ? 'text' : 'password'}
                name='newPassword'
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                onFocus={() => setPswdMsg(true)}
                onBlur={() => setPswdMsg(false)}
                // ARIA ATTRIBUTES:
                aria-label='NEW PASSWORD'
                />
                <Button
                variant='warning'
                id='showPswdBtn2'
                onClick={() => setShowNewPswd((prev) => !prev)}
                // ARIA ATTRIBUTES:
                aria-label={showNewPswd ? 'Hide Password': 'Show Password'}
                aria-pressed={showNewPswd}
                aria-expanded={showNewPswd}
                >
                {showNewPswd ? (
                    <>
                        <EyeOff aria-hidden='true' focusable='false'/>
                    </>
                    ): (
                    <>
                        <Eye aria-hidden='true' focusable='false'/>
                    </>
                )}
                </Button>
            </div>
               {pswdMsg && (
                <div className="p-2" aria-live='polite'>
                    <h6 className='msgText' aria-label='Password Message Text'>
                        We will never share <br/>your password
                    </h6>
                </div>
            )}
        </div>
        {/* Error Message */}
        {/* <div className="p-2">Second item</div> */}
        </Stack>
        </div>
        {/* ========END OF INPUT============== */}
        {/* STACK 3 */}
         <Stack gap={3} id='editPswdStack3'>
      <div className="p-2" id='submitBtnBlock'>
        <Button
        variant='light'
        id='editPswdBtn'
        type='submit'
        disabled={loading}
        aria-label={loading ? 'Submitting' : 'CHANGE PASSWORD'}
        >
            {loading ? 'Submitting' : 'CHANGE PASSWORD'}
        </Button>
      </div>
      <div className="p-2" id='clearBtnBlock'>
        <Button
        variant='danger'
        id='clearFormBtn'
        onClick={resetForm}
        type='button'
        >
            <RotateCcw aria-hidden='true' focusable='false'/> RESET FORM
        </Button>
      </div>
    
    </Stack>
    </form>
  )
}
