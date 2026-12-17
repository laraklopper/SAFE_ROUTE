import React from 'react'
import '../styles/pagesCss/RouteCheck.css'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

export default function RouteCheck({loggedIn, currentUser, logout}) {
  return (
    <div id='pageContainer'>
        <Header loggedIn={loggedIn} currentUser={currentUser} heading={'ROUTE CHECK'}/>
        <section id='routeCheckSection1'>
         <Row id='incidentListRow'>
          <Col>
            <div>
              {/* INCIDENT LIST */}
            </div>
          </Col>
         </Row>
         </section>
        <Footer loggedIn={loggedIn} logout={logout}/>
    </div>
  )
}
