import React from 'react'
import '../styles/pagesCss/Home.css'
import '../styles/pagesCss/PageSetup.css'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import IncidentMap from '../components/IncidentMap'

export default function Home(
  {
    loggedIn,
    currentUser,
    logout
  }
) {

  return (
    <div id='pageContainer'>
      <Header heading={'DASHBOARD'} currentUser={currentUser} loggedIn={loggedIn}/>
      <section id='homeSection1'>
         <Row id='toggleFormRow1'>
        <Col id='toggleFormCol1'/>
        <Col md={10} id='toggleForm'>
        {/* ABOUT */}
        </Col>
        <Col/>
      </Row>
      <Row>
        <Col/>
        <Col md='8'>
          <IncidentMap/>
        </Col>
      </Row>
      
      </section>
      <Footer loggedIn={loggedIn} logout={logout} currentUser={currentUser}/>
    </div>
  )
}
