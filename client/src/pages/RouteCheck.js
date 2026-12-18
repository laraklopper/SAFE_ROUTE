import React from 'react'
import '../styles/pagesCss/RouteCheck.css'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import IncidentList from '../components/IncidentList';
import IncidentPanal from '../components/IncidentPanal';

export default function RouteCheck({loggedIn, currentUser, logout}) {
  return (
    <div id='pageContainer'>
        <Header loggedIn={loggedIn} currentUser={currentUser} heading={'ROUTE CHECK'}/>
        <section id='routeCheckSection1'>
        <div id='incidentListPanal'>
          <Row id='incidentListRow'>
              <Col id='incidentListCol1'/>
                <Col md='8' id='incidentListCol2'>
                  <div id='incidentlistDiv'>
                    <IncidentList/>
                  </div>
                </Col>
                <Col id='incidentListCol3'/>
         </Row>
        </div>
        <div id='selectedIncidentPanal'>
          <Row id='incidentPanalRow'>
            <Col id='incidentPanalCol'>
              <IncidentPanal/>
            </Col>
          </Row>
        </div>
         </section>
        <Footer loggedIn={loggedIn} logout={logout}/>
    </div>
  )
}
