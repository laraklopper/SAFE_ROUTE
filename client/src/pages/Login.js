import React, { useCallback, useState } from 'react'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import '../styles/pagesCss/LoggedOut.css';
import '../styles/pagesCss/PageSetup.css'
import Header from '../components/Header'
import LoginForm from '../components/LoginForm';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import { API_URL, readJson } from '../util/api';
export default function Login({
  loggedIn,
  currentUser,
  setCurrentUser,
  setLoggedIn,
  userData, 
  setUserData,
  logout,
  setError
}) {
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()
  const submitLogin = useCallback(async () => {
    const username = String(userData.username || '').trim()
    const { password } = userData
    // Don't send the request if a field is empty (the form also shows inline errors)
    if (!username || !password) {
      setError('Please enter your username and password.')
      return
    }
    try {
      setError(null)
      setLoading(true)
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        mode: 'cors',
        headers: {
          'Content-Type':'application/json'
        },
        body: JSON.stringify({username, password })
      })
      const data = await readJson(response);// Safely parse JSON (avoid crash if server returns non-JSON)
      if (response.ok && data.token) {
        localStorage.setItem('token', data.token)
         localStorage.setItem('username', data.user?.username || username)
        localStorage.setItem('loggedIn', 'true')
        setCurrentUser(data.user)// Logged-in user returned by the server
        setUserData((prev) => ({ ...prev, password: '' }))// Don't keep the password in state
        setLoggedIn(true)// Switches App.js to the logged-in routes
        navigate('/')
      } else {
        setError(data.message || 'Login failed. Please try again')
      }
    } catch (error) {
      console.error('[ERROR: Login.js] Login request failed:', error)
      setError('Unable to reach the server. Please try again.')
    }finally{
      setLoading(false)
    }
  },[setError, userData, setLoading, setCurrentUser, setUserData, navigate, setLoggedIn])
  return (
    <div id='pageContainer'>
      <Header mainHeading={'LOGIN'} loggedIn={loggedIn} currentUser={currentUser}/>
        <section id='loginSection'>
          <Row id='loginRow1'>
            <Col/>
          </Row>
           <Row id='loginRow2'>
        <Col id='loginCol1'/>
        <Col xs={5} id='loginCol2'>
          <div id='loginPanal'>
            <LoginForm
              setUserData={setUserData}
              userData={userData}
              submitLogin={submitLogin}
              loading={loading}
            />

          </div>
        </Col>
        <Col id='loginCol3'/>
      </Row>
      <Row id='loginRow3'>
        <Col/>
      </Row>
        </section>
        <Footer logout={logout}/>

    </div>
  )
}
