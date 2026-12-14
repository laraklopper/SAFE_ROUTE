import React, { useCallback, useState } from 'react'
import '../styles/pagesCss/LoggedOut.css'
import '../styles/pagesCss/PageSetup.css'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Header from '../components/Header'
import RegistrationForm from '../components/RegistrationForm';
import { EMPTY_USER } from '../util/userUtil';
import { useNavigate } from 'react-router-dom';
export default function Register(
  {
    loggedIn,
    currentUser,
    setError
  }) {
    const [newUserData, setNewUserData] = useState(EMPTY_USER)
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()
    const addUser = useCallback(async () => {
      try {
        const response = await fetch('http://localhost:3001/auth/register', {
          method: 'POST',
          mode: 'cors',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(EMPTY_USER)
        })

         const data = await response.json().catch(() => ({}))// Attempt to parse JSON response, but if it fails, use an empty object

          /* Conditional rendering to check if the response
       is not successful (status code is not in the range 200-299)*/
      if (response.ok) {
        setError?.(null);//Clear previous errors
        alert('New User successfully added')//Notify the user of successful registration
        navigate('/');//Navigate back to Login Page after successful registration
      } else {
        const message = data.message || 'Registration failed.';
        setError?.(message);
        console.error(`Registration failed: ${message}`);//Log an error message in the console for debugging purposes
      }
      } catch (error) {
        console.error();
        setError()
      }finally{
        setLoading(false)
      }
    },[setError, setLoading, navigate])


  return (
    <div id='pageContainer'>
      <Header currentUser={currentUser} loggedIn={loggedIn}/>
      <section id='regisSection'>
        <Row id='regisRow1'>
          <Col/>
        </Row>
        <Row id='regisRow2'>
          <Col id='regisFormCol1'/>
          <Col md={10} id='regisFormCol2'>
            <div id='registrationPanal'>
              <RegistrationForm
                newUserData={newUserData}
                setNewUserData={setNewUserData}
                addUser={addUser}
                loading={loading}
              />
            </div>
          </Col>
          <Col id='regisFormCol3'/>
        </Row>
        <Row id='regisRow3'>
          <Col/>
        </Row>

      </section>
    </div>
  )
}
