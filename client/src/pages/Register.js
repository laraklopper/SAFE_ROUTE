import React from 'react'
import '../styles/pagesCss/LoggedOut.css'
import '../styles/pagesCss/PageSetup.css'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Header from '../components/Header'

export default function Register(
  {
    loggedIn,
    currentUser
  }) {
  return (
    <div id='pageContainer'>
      <Header currentUser={currentUser} loggedIn={loggedIn}/>
      <section id='regisSection'>
        <Row>
          <Col/>
        </Row>
        <Row>
          <Col/>
          <Col md={10} xs={12}>
            <div id='registrationPanal'>

            </div>
          </Col>
          <Col/>
        </Row>
        <Row>
          <Col/>
        </Row>

      </section>
    </div>
  )
}
