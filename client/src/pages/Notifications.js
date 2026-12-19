import React, { useState } from 'react'
import '../styles/pagesCss/Notifications.css'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Stack from 'react-bootstrap/Stack';
import Header from '../components/Header'
import Footer from '../components/Footer'
import AdminRegisForm, { showRolePanel } from '../components/AdminRegisForm'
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
        <span id='notificationHeadSpan'>
          <h6 id='notifyListHeading'>NOTIFICATIONS</h6><AlertTriangle aria-hidden='true' focusable='false'/>
        </span>
      </div>
      {/* <div className="p-2" id='notificationsLoadingBlock'>
        <p>LOADING NOTIFICATIONS</p>
      </div> */}
      <div className="p-2" id='notificationsBlock'>
      <ul id='notificationsList'>
        {/* ROLE PANEL: shown when the server says the moderator/admin offer is
           available (age, account age, not declined/cleared in the last 6 months)
           or the user is already a moderator/admin (option to remove the status) */}
        {showRolePanel(currentUser) && (
          <li id='roleRegisPanal' className='notifyListItem'>
            <div id='updateRolePanal'>
                <AdminRegisForm
                  currentUser={currentUser}
                  setCurrentUser={setCurrentUser}
                  setError={setError}
                />
            </div>
          </li>
        )}
        {!showRolePanel(currentUser) && (
          <li className='notifyListItem'>NO NEW NOTIFICATIONS</li>
        )}
        {/* INFORM USER IF THERE ARE BEEN NEW REPORTS IN THERE ADDRESS.CITY IN THE LAST 24 HOURS */}
        {/* <li className='notifyListItem'>
          <div id='alertsNotificationPanal'>
            <span className='newNotifySpan'>
              <h6>NEW NOTIFICATIONS IN LAST 24</h6>
            </span>
          </div>
        </li> */}
      </ul>
      </div>
    </Stack>
        </Col>
        <Col id='notifyCol3'/>
      </Row>
          </div>
          <Row id='noteRow1'>
            <Col id='noteCol1'></Col>
          </Row>
        </section>
        <Footer loggedIn={loggedIn} logout={logout} currentUser={currentUser}/>
    </div>
  )
}
