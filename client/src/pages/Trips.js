import React from 'react'
import '../styles/pagesCss/Routes.css'
import '../styles/pagesCss/PageSetup.css'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Header from '../components/Header'
import Footer from '../components/Footer'
import AddTrip from '../components/AddTrip';

export default function Trips(
  {
    currentUser,
    loggedIn,
    logout
  }
) {
  return (
    <div id='pageContainer'>
      <Header currentUser={currentUser} loggedIn={loggedIn}/>
        <section id='tripsSection1'>
          <Row id='addTripRow'>
          <Col id='addTripCol1'/>
            <Col id='addTripCol2' md='10'>
              <div id='addTripPanal'>
                <AddTrip currentUser={currentUser}/>
              </div>
              </Col>
              <Col id='addTripCol3'/>
              </Row>
        </section>
      <Footer loggedIn={loggedIn} logout={logout}/>
    </div>
  )
}

