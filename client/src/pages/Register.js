import React, { useCallback, useState } from 'react'
import '../styles/pagesCss/LoggedOut.css'
import '../styles/pagesCss/PageSetup.css'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Header from '../components/Header'
import Footer from '../components/Footer';
import RegistrationForm from '../components/RegistrationForm';
import { EMPTY_USER, validateRegistration } from '../util/userUtil';
import { API_URL, readJson } from '../util/api';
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

    // Reset every field back to its empty value (CLEAR FORM button)
    const clearForm = useCallback(() => {
      setNewUserData(EMPTY_USER)
      setError?.(null)
    }, [setError])

    const addUser = useCallback(async () => {
      // Client-side checks first so obvious mistakes don't cost a request
      // (the server enforces the same rules)
      const validationError = validateRegistration(newUserData)
      if (validationError) {
        setError?.(validationError)
        return
      }

      // Only send the fields the server accepts (role is always 'commuter' and reputation 0, set by the server)
      const { username, fullName, contactDetails, dateOfBirth, address, password, adminDataConsent } = newUserData
      const payload = {
        username: username.trim(),
        fullName: {
          firstName: fullName.firstName.trim(),
          lastName: fullName.lastName.trim(),
        },
        contactDetails: {
          email: contactDetails.email.trim(),
          contactNumber: contactDetails.contactNumber.replace(/\s+/g, ''),
        },
        dateOfBirth,
        address: {
          city: address.city.trim(),
          province: address.province,
        },
        password,
        adminDataConsent,
      }

      try {
        setError?.(null)
        setLoading(true)
        const response = await fetch(`${API_URL}/auth/register`, {
          method: 'POST',
          mode: 'cors',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload)
        })

        const data = await readJson(response)

        if (response.ok) {
          setNewUserData(EMPTY_USER)// Clear the form (including the password)
          alert('Registration successful. Please log in.')//Notify the user of successful registration
          navigate('/');//Navigate back to Login Page after successful registration
        } else {
          const message = data.message || 'Registration failed.';
          setError?.(message);
          console.error(`[ERROR: Register.js] Registration failed: ${message}`);
        }
      } catch (error) {
        console.error('[ERROR: Register.js] Registration request failed:', error);
        setError?.('Unable to reach the server. Please try again.')
      } finally {
        setLoading(false)
      }
    },[newUserData, setError, navigate])


  return (
    <div id='pageContainer'>
      <Header mainHeading={'REGISTER'} currentUser={currentUser} loggedIn={loggedIn}/>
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
                clearForm={clearForm}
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
      <Footer loggedIn={loggedIn}/>
    </div>
  )
}
