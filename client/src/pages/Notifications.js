import React, { useState } from 'react'
import '../styles/pagesCss/Notifications.css'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Stack from 'react-bootstrap/Stack';
import Header from '../components/Header'
import Footer from '../components/Footer'
import AdminRegisForm from '../components/AdminRegisForm'
import { AlertTriangle } from 'lucide-react';

export default function Notifications({loggedIn, currentUser, setCurrentUser, logout, setError}) {
  const [notificationsLoading, setNotificationsLoading] = useState(true)
  return (
    <div id='pageContainer'>
        <Header heading={'NOTIFICATIONS'} loggedIn={loggedIn} currentUser={currentUser}/>
        <section id='noteSec1'>
          <div id='notificationsPanal'>
           <Row>
        <Col>1 of 3</Col>
        <Col xs={12} md={10}>
          <Stack gap={3}>
      <div className="p-2" id='notifyHeadBlock'>
        <span className='headingSpan'>
          <h6 id='listHeading'>NOTIFICATIONS</h6><AlertTriangle/>
        </span>
      </div>
      <div className="p-2" >
        <div>
          <AdminRegisForm
                currentUser={currentUser}
                setCurrentUser={setCurrentUser}
                setError={setError}
              />
        </div>
      </div>
      <div className="p-2">Third item</div>
    </Stack>
        </Col>
        <Col>3 of 3</Col>
      </Row>
            

          </div>
       
          <Row id='noteRow1'>
            <Col id='noteCol1'>
              
            </Col>
          </Row>
        </section>
        <Footer loggedIn={loggedIn} logout={logout}/>
    </div>
  )
}
