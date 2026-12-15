import React, { useCallback, useState } from 'react'
import '../styles/pagesCss/Profile.css'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Header from '../components/Header'
import Footer from '../components/Footer'
import ProfilePanal from '../components/ProfilePanal';
import EditPassword from '../components/EditPassword';
import EditProfile from '../components/EditProfile';
import { emptyProfileForm } from '../util/userUtil';

export default function Profile(
  {loggedIn, currentUser, logout, setError}
) {
  const [editUserData, setEditUserData] = useState(emptyProfileForm)
  const [updateProfile, setUpdateProfile] = useState(false)
  const [updatePassword, setUpdatePassword] = useState(false)
  const [loadingEdit, setLoadingEdit] = useState(false)

  const toggleEditProfile = useCallback(() => {
    setUpdateProfile((prev) => !prev)
    setUpdatePassword(false)

  },[])
    const toggleEditPassword = useCallback(() => {
    setUpdatePassword((prev) => !prev)
    setUpdateProfile(false)
  },[])
  
  const editProfile = useCallback(() => {
    setError?.(null)// Clear old errors
    setLoadingEdit(true)// Display loading state while saving
    try {
      
    } catch (error) {
      
    }
  },[])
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
      <Footer loggedIn={loggedIn} logout={logout}/>
    </div>
  )
}
