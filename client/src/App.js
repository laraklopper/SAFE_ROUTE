import React, { useCallback, useEffect, useState } from 'react'
import './App.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import {Bug} from 'lucide-react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import { MAIN_USER_DATA } from './util/userUtil';
import { API_URL, readJson } from './util/api';
import ProtectedUserRoute from './protectedRoutes/ProtectedUserRoute';
import Notifications from './pages/Notifications';
import RouteCheck from './pages/RouteCheck';
import Profile from './pages/Profile';
import ProtectedAdminRoute from './protectedRoutes/ProtectedAdminRoute';
import ManageUsers from './pages/ManageUsers';
import ManageReports from './pages/ManageReports';
import ProtectedUserRoleRoute from './protectedRoutes/ProtectedRoleRoute';
import Trips from './pages/Trips';
export default function App() {
  const [currentUser, setCurrentUser] = useState(null)// Logged-in user
  // const [users, setUsers] = useState([])// List of all users (only filled in for admins)
  const [userData, setUserData] = useState(MAIN_USER_DATA);// Login form data (username + password)
  const [loggedIn, setLoggedIn] = useState(false)
  const [checkingSession, setCheckingSession] = useState(() => Boolean(localStorage.getItem('token')))
  const [error, setError] = useState(null)

  const navigate = useNavigate()
  const { pathname } = useLocation()

  // Clear the global error banner when moving to another page so old errors don't linger
  useEffect(() => {
    setError(null)
  }, [pathname])

  const clearSession = useCallback(() => {
    localStorage.removeItem('token')
    localStorage.removeItem('username')
    localStorage.removeItem('loggedIn')
    setLoggedIn(false)
    setCurrentUser(null)
    setUserData(MAIN_USER_DATA)
  }, [])

  const logout = useCallback(() => {
    clearSession()
    setError(null)
    navigate('/')
  },[clearSession, navigate])

  // Restore the session on page refresh if a valid token is stored
  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) return
    let cancelled = false
    const restoreSession = async () => {
      try {
        const response = await fetch(`${API_URL}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        const data = await readJson(response)
        if (cancelled) return
        if (response.ok && data.user) {
          setCurrentUser(data.user)
          setLoggedIn(true)
        } else {
          clearSession()// Expired or invalid token
        }
      } catch (err) {
        console.error('[ERROR: App.js] Unable to restore session:', err)
      } finally {
        if (!cancelled) setCheckingSession(false)
      }
    }
    restoreSession()
    return () => { cancelled = true }
  }, [clearSession])

  if (checkingSession) {
    return <p style={{textAlign: 'center', marginTop: '2rem'}} aria-live='polite'>Loading...</p>
  }

  return (
    <>
      <Container fluid id='appContainer'>
        <Row id='globalErrorRow'>
          <Col id='errorCol1'/>
          <Col xs={5} id='errorCol2'>
            <div id='errorBlock'>
              {error && (
                <span>
                  <Bug style={{color: '#670000'}} aria-hidden='true' focusable='false'/>
                  <p id='errorText'>{error}</p>
                </span>
              )}
            </div>
          </Col>
          <Col id='errorCol3'/>
        </Row>
        <Routes>
          {loggedIn ? (
            <>
              <Route path='/' element={
                <ProtectedUserRoute currentUser={currentUser}>
                  <Home
                  loggedIn={loggedIn}
                  currentUser={currentUser}
                  logout={logout}
                />
                </ProtectedUserRoute>
                
              }/>
              <Route path='/notify' element={
                <ProtectedUserRoute currentUser={currentUser}>
                  <Notifications
                    loggedIn={loggedIn}
                    currentUser={currentUser}
                    setCurrentUser={setCurrentUser}
                    logout={logout}
                    setError={setError}
                  />
                </ProtectedUserRoute>
              }/>
              <Route path='/routeCheck' element={
                <ProtectedUserRoute currentUser={currentUser}>
                  <RouteCheck loggedIn={loggedIn} currentUser={currentUser} logout={logout} setError={setError}/>
                </ProtectedUserRoute>
              }/>
              <Route path='/trips' element={
                <ProtectedUserRoute currentUser={currentUser}>
                 <Trips loggedIn={loggedIn} currentUser={currentUser} logout={logout} setError={setError}/> 
                </ProtectedUserRoute>
              }/>
              <Route path='/profile' element={
                <ProtectedUserRoute currentUser={currentUser}>
                  <Profile
                    loggedIn={loggedIn}
                    currentUser={currentUser}
                    setCurrentUser={setCurrentUser}
                    logout={logout}
                    setError={setError}
                  />
                </ProtectedUserRoute>
              }/>
              <Route path='/manageReports' element={
                <ProtectedUserRoleRoute currentUser={currentUser}>
                    <ManageReports currentUser={currentUser} loggedIn={loggedIn} logout={logout}/>
                </ProtectedUserRoleRoute>
              }/>
              <Route path='/manageUsers' element={
                <ProtectedAdminRoute currentUser={currentUser}>
                  <ManageUsers currentUser={currentUser} loggedIn={loggedIn} logout={logout}/>
                </ProtectedAdminRoute>
              }/>
              <Route path='*' element={<Navigate to='/' replace/>}/>
            </>
          ):(
            <>
              <Route path='/' element={
                <Login
                  loggedIn={loggedIn}
                  currentUser={currentUser}
                  setUserData={setUserData}
                  userData={userData}
                  setLoggedIn={setLoggedIn}
                  setCurrentUser={setCurrentUser}
                  setError={setError}
                />
              }/>
              <Route path='/reg' element={
                <Register
                  loggedIn={loggedIn}
                  currentUser={currentUser}
                  setError={setError}
                />
              }/>
              <Route path='*' element={<Navigate to='/' replace/>}/>
            </>
          )}
        </Routes>
      </Container>
    </>
  )
}
