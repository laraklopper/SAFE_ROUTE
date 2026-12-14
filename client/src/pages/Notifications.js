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
           <Row id='notificationsRow'>
        <Col id='notifyCol1'/>
        <Col xs={12} md={10} id='notifyCol2'>
          <Stack gap={3} id='notificationListStack'>
      <div className="p-2" id='notifyHeadBlock'>
        <span className='headingSpan'>
          <h6 id='listHeading'>NOTIFICATIONS</h6><AlertTriangle/>
        </span>
      </div>
      <div className="p-2" id='notificationsBlock'>
      <ul id='notificationsList'>
        {/* MAKE THIS FORM ACCESSIBLE IF THE USER
           - has been a user for 3 months (1 day for development)
           - meets the age requirements
           - is not a moderator or admin user
            */}
          <li id='roleRegisPanal' className='notifyListItem'>
            <div id='updateRolePanal'>
                <AdminRegisForm
                  currentUser={currentUser}
                  setCurrentUser={setCurrentUser}
                  setError={setError}
                />
            </div>
          </li>
      </ul>
        
      </div>
    </Stack>
        </Col>
        <Col id='notifyCol3'/>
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
