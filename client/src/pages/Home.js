import React, { useCallback, useState } from 'react'
import '../styles/pagesCss/Home.css'
import '../styles/pagesCss/PageSetup.css'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import ReportForm from '../components/ReportForm';
import { ALERT_BODY } from '../util/formUtil'
import { API_URL, readJson } from '../util/api'
export default function Home(
  {
    loggedIn,
    currentUser,
    logout
  }
) {
  const [showReportForm, setShowReportForm] = useState(false)
  const [newAlertData, setNewAlertData] = useState(ALERT_BODY)
  const [loadingAlert, setLoadingAlert] = useState(false)

  const toggleReportForm = () => setShowReportForm((prev) => !prev)

  // Function to send a new incident report to the server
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
  return (
    <div id='pageContainer'>
      <Header heading={'DASHBOARD'} currentUser={currentUser} loggedIn={loggedIn}/>
      <section id='homeSection1'>
         <Row id='toggleFormRow1'>
        <Col id='toggleFormCol1'/>
        <Col xs={5} id='toggleForm'>
          <div id='toggleReportFormBlock'>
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
        </Col>
        <Col/>
      </Row>
      {showReportForm && (
<div id='reportFormPanal'>
<Row id='reportFormRow'>
        <Col id='reportFormCol1'/>
        <Col md={10} xs={12} id='reportFormCol2'>
          <div id='reportIncidentPanal'>
            <ReportForm 
            setNewAlertData={setNewAlertData}
            loadingAlert={loadingAlert}
            newAlertData={newAlertData}
            currentUser={currentUser}
              addIncident={addIncident}
            />
          </div>
        </Col>
        <Col id='reportFormCol3'/>
      </Row>
      </div>
      )}
      
      </section>
      <Footer loggedIn={loggedIn} logout={logout}/>
    </div>
  )
}
