import React, { useState } from 'react'
import '../styles/pagesCss/LoggedOut.css'
import '../styles/pagesCss/PageSetup.css'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Header from '../components/Header'
import RegistrationForm from '../components/RegistrationForm';
import { EMPTY_USER } from '../util/userUtil';
export default function Register(
  {
    loggedIn,
    currentUser
  }) {
    const [newUserData, setNewUserData] = useState(EMPTY_USER)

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
