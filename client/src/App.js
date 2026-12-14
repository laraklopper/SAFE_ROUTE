import React, { useCallback, useState } from 'react'
import '../src/App.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import {Bug} from 'lucide-react'
import { Route, Routes, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import { INITIAL_USER_DATA, MAIN_USER_DATA } from './util/userUtil';
export default function App() {
  const [currentUser, setCurrentUser] = useState(null)// Logged-in user
  // const [users, setUsers] = useState([])// List of all users (only filled in for admins)
  const [userData, setUserData] = useState(INITIAL_USER_DATA);
  const [loggedIn, setLoggedIn] = useState(false)
  const [error, setError] = useState(null)

  const navigate = useNavigate()
  const logout = useCallback(() => {
    localStorage.removeItem('token')
    localStorage.removeItem('username')
    localStorage.removeItem('loggedIn')
    setLoggedIn(false)
    setCurrentUser(null)
    setUserData(MAIN_USER_DATA)
    navigate('/')
  },[navigate])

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
              <Route exact path='/' element={
                <Home
                  loggedIn={loggedIn}
                  currentUser={currentUser}
                  logout={logout}
                />
              }/>
            </>
          ):(
            <>
              <Route exact path='/' element={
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
            </>
          )}
        </Routes>
      </Container>
    </>
  )
}
