import React, { useState } from 'react'
import '../src/App.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import {Bug} from 'lucide-react'
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
export default function App() {
  const [currentUser, setCurrentUser] = useState(null)
  // const [users, setUsers] = useState([])
  const [userData, setUserData] = useState({})
  const [loggedIn, setLoggedIn] = useState(false)
  const [error, setError] = useState(null)


  return (
    <>
      <Container>
        <Row>
          <Col id='errorCol1'/>
          <Col xs={5} id='errorCol2'>
            <div>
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
                <Home/>
              }/>
            </>
          ):(
            <>
              <Route exact path='/' element={
                <Login/>
              }/>
              <Route path='/reg' element={
                <Register/>
              }/>
            </>
          )}
        </Routes>
      </Container>
    </>
  )
}
