import React from 'react'
import '../styles/pagesCss/RouteCheck.css'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import AddTrip from '../components/AddTrip';

export default function RouteCheck({loggedIn, currentUser, logout}) {
  return (
    <div id='pageContainer'>
        <Header loggedIn={loggedIn} currentUser={currentUser} heading={'ROUTE CHECK'}/>
        <section id='routeCheckSection1'>
          <Row id='addTripRow'>
          <Col id='addTripCol1'/>
            <Col id='addTripCol2' md='10'>
              <div id='addTripPanal'>
                <AddTrip
                  currentUser={currentUser}
                />
              </div>
            </Col>
            <Col id='addTripCol3'/>
          </Row>
        </section>
        <Footer loggedIn={loggedIn} logout={logout}/>
    </div>
  )
}
