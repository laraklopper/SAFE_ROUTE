//Profile.js
// IMPORT REQUIRED MODULES AND PACKAGES
import React, { useCallback, useState } from 'react'
// IMPORT CSS STYLESHEETS
import '../styles/pagesCss/PageSetup.css'
import '../styles/pagesCss/Profile.css'
// IMPORT BOOTSTRAP COMPONENTS
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Header from '../components/Header'
import Footer from '../components/Footer'
import ProfilePanal from '../components/ProfilePanal';
import EditPassword from '../components/EditPassword';
import EditProfile from '../components/EditProfile';
import { buildProfileUpdates, emptyProfileForm } from '../util/userUtil';
import { API_URL, readJson } from '../util/api';

//====MAIN PROFILE FUNCTION COMPONENT========
export default function Profile(//Export default Profile.js Function component
  {//PROPS PASSED FROM PARENT COMPONENT (App.js)
    loggedIn, 
    currentUser,
    setCurrentUser,
    logout,
    setError
  }
) {
  //=========STATE VARIABLES=================
  const [editUserData, setEditUserData] = useState(emptyProfileForm)
  const [updateProfile, setUpdateProfile] = useState(false)
  const [updatePassword, setUpdatePassword] = useState(false)
  const [loadingEdit, setLoadingEdit] = useState(false)

  //=======EVENT LISTENERS================
  const toggleEditProfile = useCallback(() => {
    setUpdateProfile((prev) => !prev)
    setUpdatePassword(false)

  },[])
    const toggleEditPassword = useCallback(() => {
    setUpdatePassword((prev) => !prev)
    setUpdateProfile(false)
  },[])
  
  //==========REQUESTS/CALLBACKS===================
  /*Sends a PATCH request to /users/editProfile with only the fields the
  user filled in. On success the logged-in user is replaced with the
  updated user returned by the server and the form is cleared*/
  const editProfile = useCallback(async () => {
    setError?.(null)// Clear old errors
    // Validate and build the request body before sending
    const { updates, error: validationError } = buildProfileUpdates(editUserData)
    if (validationError) {
      setError?.(validationError)
      alert(validationError)
      return false
    }
    const token = localStorage.getItem('token')
    if (!token) {
      const msg = 'User is not authenticated. Please log in again.'
      setError?.(msg)
      alert(msg)
      return false
    }
    setLoadingEdit(true)// Display loading state while saving
    try {
      const response = await fetch(`${API_URL}/users/editProfile`, {
        method: 'PATCH',//HTTP Request method
        mode: 'cors',
        headers: {
          'Content-Type': 'application/json',//Specify the Content-Type in the payload as JSON
          'Authorization':`Bearer ${token}`,
        },
        body: JSON.stringify(updates)
      })
      const data = await readJson(response);// Safely parse JSON (avoid crash if server returns non-JSON)
      /* Conditional rendering to check if the response
         is not successful (status code is not in the range 200-299)*/
      if (!response.ok) {
        const msg = data.message || 'Failed to update profile.'
        setError?.(msg)
        alert(msg)
        return false
      }
      if (data.user) setCurrentUser?.(data.user)// Show the new details straight away
      setEditUserData(emptyProfileForm)// Clear the form (no confirm prompt)
      setUpdateProfile(false)// Close the edit panel
      console.log('[SUCCESS: Profile.js] Profile updated')
      alert(data.message || 'Profile updated successfully.')
      return true
    } catch (error) {
      console.error('[ERROR: Profile.js, editProfile]', error);//Log an error message in the console for debugging purposes
      setError?.('An error occurred while updating your profile.')// Set the error state to display the error in the UI
      return false
    }finally{
      setLoadingEdit(false);
    }
  },[setError, setCurrentUser, editUserData])

  /*Sends a DELETE request to /users/deleteUser/:id. The server deletes
  the logged-in user's profile (the id must match the JWT), then the
  user is logged out. UserProfile.js asks for confirmation first*/
  const deleteProfile = useCallback(async() => {
     setError?.(null)// Clear old errors
    const token = localStorage.getItem('token')
    const userId = currentUser?.id || currentUser?._id// The server sends 'id' (toPublicUser)
    //Conditional rendering to check if token and user exist
    if (!token || !userId) {
      const msg = 'User is not authenticated. Please log in again.'
      setError?.(msg)
      alert(msg)
      return
    }
    try {
      const response = await fetch(`${API_URL}/users/deleteUser/${userId}`, {
        method: 'DELETE',//HTTP request method
        mode: 'cors',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`// Attach JWT token for authorization
        }
      })

      const data = await response.json().catch(() => ({}));// Safely parse JSON (avoid crash if server returns non-JSON)
      if (!response.ok) {
        const errorMessage = data.message || 'Failed to delete profile.'
        setError?.(errorMessage)
        console.error('[ERROR: Profile.js, deleteProfile]', errorMessage)
        alert(errorMessage)
        return
      }

      console.log('[SUCCESS: Profile.js] Profile deleted')
      alert(data.message || 'Profile deleted successfully.')
      logout?.()// Clear the token and stored user, then redirect to the login page
    } catch (error) {
      const msg = 'An error occurred while deleting your profile.'
      setError?.(msg)// Set the error state to display the error in the UI
      console.error('[ERROR: Profile.js, deleteProfile]', error)
      alert(msg)
    }
  },[setError, currentUser?.id, currentUser?._id, logout])
  //=====================================================
  return (
    <div id='pageContainer' role='main'>
      <Header loggedIn={loggedIn} currentUser={currentUser} heading={'PROFILE'}/>
      <section id='profileSec1'>
        <div id='userProfileBlock'>
           <Row id='profilePanalCol'>
        <Col id='profilePanalRow'>
          <ProfilePanal
            currentUser={currentUser}
            toggleEditPassword={toggleEditPassword}
            toggleEditProfile={toggleEditProfile}
            updatePassword={updatePassword}
            updateProfile={updateProfile}
            deleteProfile={deleteProfile}
          />
        </Col>
      </Row>
      <div id='editPanal'>
      {updateProfile && (
        <div id='editProfilePanal'>
          <Row id='editProfileRow'>
          <Col id='editProfileCol1'/>
            <Col md={10} xs={12} id='editProfileCol2'>
            <div id='editProfileFormPanal'>
              <EditProfile
                currentUser={currentUser}
                editProfile={editProfile}
                loadingEdit={loadingEdit}
               editUserData={editUserData}
                setEditUserData={setEditUserData}
              />
            </div>
            </Col>
            <Col id='editProfileCol3'/>
          </Row>
        </div>
      )}
      {updatePassword && (
        <div id='editPswdPanal'>
          <Row id='updatePswdRow'>
            <Col id='updatePswdCol1'/>
            <Col xs={6} id='updatePswdCol2'>
              <div id='editPswdFormPanal'>
                <EditPassword
                  setError={setError}
                  onSuccess={() => setUpdatePassword(false)}// Close the panel after a successful change
                />
              </div>
            </Col>
            <Col id='updatePswdCol3'/>
          </Row>
        </div>
      )}
      </div>
        </div>
      </section>
      <Footer loggedIn={loggedIn} logout={logout} currentUser={currentUser}/>
    </div>
  )
}
