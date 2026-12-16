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

  const addIncident = useCallback(async (params) => {
    setLoadingAlert(true)
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost:3001/alerts/addIncident', {
        method: 'POST',
        mode: 'cors',
        headers: {
          'Content-Type' : 'appication/json',
          'Authorization' : `Bearer ${token}`,
        },
        body: JSON.stringify()
      })
      
    } catch (error) {
      
    }
  },[])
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
