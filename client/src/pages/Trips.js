import React, { useCallback, useState } from 'react'
import '../styles/pagesCss/Routes.css'
import '../styles/pagesCss/PageSetup.css'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
import Header from '../components/Header'
import Footer from '../components/Footer'
import AddTrip from '../components/AddTrip';
import { TRIP_BODY } from '../util/travelUtil';
import { ALERT_BODY } from '../util/formUtil';
import { API_URL, readJson } from '../util/api';
import ReportForm from '../components/ReportForm';

export default function Trips(
  {
    currentUser,
    loggedIn,
    logout,
    setError
  }
) {
  
  const [showAddTrip, setShowAddTrip] = useState(false)
  const [showReportForm, setShowReportForm] = useState(false)
  const [newTripBody, setNewTripBody] = useState(TRIP_BODY)
  const [loadingNewTrip, setLoadingNewTrip] = useState(false)
 const [newAlertData, setNewAlertData] = useState(ALERT_BODY)
  const [loadingAlert, setLoadingAlert] = useState(false)
  const toggleNewTripForm = useCallback(() =>{
    setShowAddTrip(prev => !prev)
    setShowReportForm(false)
  },[])
 const toggleReportForm = useCallback(() =>{
    setShowReportForm(prev => !prev)
    setShowAddTrip(false)
  },[])
    const addIncident = useCallback(async () => {
      const token = localStorage.getItem('token')
      if (!token) {
        alert('User is not authenticated. Please log in again.')
        return false
      }
      setLoadingAlert(true)// Display loading state while saving
      try {
        const response = await fetch(`${API_URL}/alerts/addIncident`, {
          method: 'POST',//HTTP Request method
          mode: 'cors',
          headers: {
            'Content-Type': 'application/json',//Specify the Content-Type in the payload as JSON
            'Authorization': `Bearer ${token}`,
          },
          body: JSON.stringify(newAlertData)
        })
        const data = await readJson(response);// Safely parse JSON (avoid crash if server returns non-JSON)
        // Conditional rendering to check if the response is not successful
        if (!response.ok) {
          alert(data.message || 'Failed to report incident.')
          return false
        }
        console.log('[SUCCESS: Home.js, addIncident] Incident reported')
        setNewAlertData(ALERT_BODY)// Clear the form
        setShowReportForm(false)// Close the report panel
        alert(data.message || 'Incident reported successfully.')
        return true
      } catch (error) {
        console.error('[ERROR: Home.js, addIncident]', error);//Log an error message in the console for debugging purposes
        alert('An error occurred while reporting the incident.')
        return false
      } finally {
        setLoadingAlert(false)
      }
    },[newAlertData])
  // Function to send a new trip to the server
  const addNewTrip = useCallback(async () => {
    const token = localStorage.getItem('token')
    if (!token) {
      alert('User is not authenticated. Please log in again.')
      return false
    }
    setError?.(null)// Clear old errors
    setLoadingNewTrip(true)// Display loading state while saving
    try {
      const response = await fetch(`${API_URL}/trips/addTrip`, {
        method: 'POST',//HTTP Request method
        mode: 'cors',
        headers: {
          'Content-Type': 'application/json',//Specify the Content-Type in the payload as JSON
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newTripBody)
      })
      const data = await readJson(response);// Safely parse JSON (avoid crash if server returns non-JSON)
      // Conditional rendering to check if the response is not successful
      if (!response.ok) {
        const msg = data.message || 'Failed to add trip.'
        setError?.(msg)
        alert(msg)
        return false
      }
      console.log('[SUCCESS: Trips.js, addNewTrip] Trip added')
      setNewTripBody(TRIP_BODY)// Clear the form
      setShowAddTrip(false)// Close the form panel
      alert(data.message || 'Trip added successfully.')
      return true
    } catch (error) {
      console.error('[ERROR: Trips.js, addNewTrip]', error);//Log an error message in the console for debugging purposes
      setError?.('Error occurred while adding new Trip.')
      alert('An error occurred while adding the trip.')
      return false
    } finally {
      setLoadingNewTrip(false)
    }
  },[setError, newTripBody])
  return (
    <div id='pageContainer'>
      <Header currentUser={currentUser} loggedIn={loggedIn}/>
        <section id='tripsSection1'>
<div id='tripsSection1Panal'>
    <Row id='toggleAddTripRow'>
        <Col id='toggleAddTripCol1'/>
        <Col xs={5} id='toggleAddTripCol2'>
          <Stack gap={3} id='toggleTripFormStack' >
      <div className="p-2" id='toggleTripBtnBlock1'>
          <Button
          variant='light'
          id='toggleNewTripBtn'
          onClick={toggleNewTripForm}
          aria-pressed={showAddTrip}
          aria-expanded={showAddTrip}
          >
            {showAddTrip ? 'CLOSE FORM': 'ADD TRIP'}
          </Button>
      </div>
      <div className="p-2" id='toggleTripBtnBlock2'>
        <Button
         variant='light'
            id='toggleReportFormBtn'
            onClick={toggleReportForm}
            aria-label={showReportForm ? 'CLOSE FORM': 'OPEN REPORT FORM'}
            aria-pressed={showReportForm}
            aria-expanded={showReportForm}
            aria-controls='reportFormPanal'
        >
          {showReportForm ? 'CLOSE FORM': 'OPEN REPORT FORM'}
        </Button>
      </div>
    </Stack>
        </Col>
        <Col id='toggleAddTripCol3'/>
      </Row>
      <div id='tripReportForms'>
      {showAddTrip && (
        <div id='addTripFormPanal'>
  <Row id='addTripRow'>
          <Col id='addTripCol1'/>
            <Col id='addTripCol2' md='8'>
              <div id='addTripPanal'>
                <AddTrip 
                currentUser={currentUser}
                  newTripBody={newTripBody}
                  setNewTripBody={setNewTripBody}
                  addNewTrip={addNewTrip}
                  loadingNewTrip={loadingNewTrip}
                />
              </div>
              </Col>
              <Col id='addTripCol3'/>
              </Row>
        </div>
      )}
      {showReportForm && (
        <div id='reportFormPanal'>
       <Row id='reportFormRow'>
        <Col id='reportFormCol1'/>
        <Col md={10} xs={12} id='reportFormCol2'>
          <div id='reportIncidentPanal'>
          <ReportForm
  currentUser={currentUser}
  setNewAlertData={setNewAlertData}
  newAlertData={newAlertData}
  addIncident={addIncident}
  loadingAlert={loadingAlert}
/>
          </div>
        </Col>
        <Col id='reportFormCol3'/>
      </Row>
      </div>
      )}
      </div> 
</div>
      
        </section>
      <Footer loggedIn={loggedIn} logout={logout} currentUser={currentUser}/>
    </div>
  )
}

