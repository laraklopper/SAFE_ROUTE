import React from 'react'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import '../styles/pagesCss/PageSetup.css'
import Header from '../components/Header'
import LoginForm from '../components/LoginForm';
export default function Login({
  loggedIn,
  currentUser,
  userData, 
  setUserData,
  setError
}) {
  return (
    <div id='pageContainer'>
      <Header mainHeading={'LOGIN'} loggedIn={loggedIn} currentUser={currentUser}/>
        <section id='loginSection'>
          <Row id='loginRow1'>
            <Col/>
          </Row>
           <Row id='loginRow2'>
        <Col/>
        <Col xs={5}>
          <div id='loginPanal'>
            <LoginForm
              setUserData={setUserData}
              userData={userData}
            />

          </div>
        </Col>
        <Col></Col>
      </Row>
      <Row id='loginRow3'>
        <Col/>
      </Row>
        </section>

    </div>
  )
}
