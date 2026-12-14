import React from 'react'
import '../styles/pagesCss/Notifications.css'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import Header from '../components/Header'
import Footer from '../components/Footer'
import AdminRegisForm from '../components/AdminRegisForm'

export default function Notifications({loggedIn, currentUser, setCurrentUser, logout, setError}) {
  return (
    <div id='pageContainer'>
        <Header heading={'NOTIFICATIONS'} loggedIn={loggedIn} currentUser={currentUser}/>
        <section id='noteSec1'>
          <Row id='noteRow1'>
            <Col id='noteCol1'>
              <AdminRegisForm
                currentUser={currentUser}
                setCurrentUser={setCurrentUser}
                setError={setError}
              />
            </Col>
          </Row>
        </section>
        <Footer loggedIn={loggedIn} logout={logout}/>
    </div>
  )
}
