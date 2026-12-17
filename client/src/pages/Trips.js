import React, { useCallback, useState } from 'react'
import '../styles/pagesCss/Routes.css'
import '../styles/pagesCss/PageSetup.css'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Header from '../components/Header'
import Footer from '../components/Footer'
import AddTrip from '../components/AddTrip';
import { TRIP_BODY } from '../util/travelUtil';

export default function Trips(
  {
    currentUser,
    loggedIn,
    logout,
    setError
  }
) {
  const [showAddTrip, setShowAddTrip] = useState(false)
  const [newTripBody, setNewTripBody] = useState(TRIP_BODY)

  const toggleNewTripForm = useCallback(() =>{
    setShowAddTrip(prev => !prev)
  },[])


  return (
    <div id='pageContainer'>
      <Header currentUser={currentUser} loggedIn={loggedIn}/>
        <section id='tripsSection1'>
          <Row id='toggleAddTripRow'>
        <Col id='toggleAddTripCol1'/>
        <Col xs={5} id='toggleAddTripCol2'>
        <div id='toggleFormDiv'>
  <Button
          variant='light'
          id='toggleNewTripBtn'
          onClick={toggleNewTripForm}
          aria-pressed={showAddTrip}
          >
            {showAddTrip ? 'CLOSE FORM': 'ADD TRIP'}
          </Button>
        </div>
        
        </Col>
        <Col id='toggleAddTripCol3'/>
      </Row>
      {showAddTrip && (
        <div id='addTripFormPanal'>
  <Row id='addTripRow'>
          <Col id='addTripCol1'/>
            <Col id='addTripCol2' md='8'>
              <div id='addTripPanal'>
                <AddTrip currentUser={currentUser}
                  newTripBody={newTripBody}
                  setNewTripBody={setNewTripBody}
                />
              </div>
              </Col>
              <Col id='addTripCol3'/>
              </Row>
        </div>
      )}
        
        </section>
      <Footer loggedIn={loggedIn} logout={logout}/>
    </div>
  )
}

