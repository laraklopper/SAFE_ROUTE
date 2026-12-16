import React, { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import ReportForm from '../components/ReportForm';
export default function Home(
  {
    loggedIn,
    currentUser,
    logout
  }
) {
  const [showReportForm, setShowReportForm] = useState(false)

  const toggleReportForm = () => setShowReportForm((prev) => !prev)
  return (
    <div>
      <Header heading={'DASHBOARD'} currentUser={currentUser} loggedIn={loggedIn}/>
      <section>
         <Row>
        <Col/>
        <Col xs={5}>
          <div id='toggleReportFormBlock'>
            <Button
            variant='light'
            id='toggleReportFormBtn'
            onClick={toggleReportForm}
            // aria-label=''
            aria-pressed={showReportForm}
            aria-expanded={showReportForm}
            // aria-controls=''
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
        <Col/>
        <Col md={8} xs={12}>
          <div id='reportIncidentPanal'>
            <ReportForm currentUser={currentUser}/>
          </div>
        </Col>
        <Col/>
      </Row>
      </div>
      )}
      
      </section>
      <Footer loggedIn={loggedIn} logout={logout}/>
    </div>
  )
}
