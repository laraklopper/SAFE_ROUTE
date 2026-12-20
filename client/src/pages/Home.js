import React, { useCallback, useEffect, useState } from 'react'
import '../styles/pagesCss/Home.css'
import '../styles/pagesCss/PageSetup.css'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import IncidentMap from '../components/IncidentMap'
import { apiRequest } from '../util/api';
import { isStaffUser } from '../util/formUtil';


export default function Home(
  {
    loggedIn,
    currentUser,
    logout
  }
) {
  const [incidents, setIncidents] = useState([])// Incidents shown on the map
  const [selectedId, setSelectedId] = useState(null)// Id of the highlighted incident on the map

  const isStaff = isStaffUser(currentUser)

  // Fetch the incidents for the map (moderators/admins also see pending incidents)
  useEffect(() => {
    let cancelled = false// Ignore the response if the page unmounts before it arrives
    const fetchIncidents = async () => {
      try {
        const requests = [apiRequest('/alerts/fetchIncidents')]
        if (isStaff) requests.push(apiRequest('/alerts/fetchPending'))
        const responses = await Promise.all(requests)
        const failed = responses.find((r) => !r.ok)
        if (failed) {
          console.error('[ERROR: Home.js, fetchIncidents]', failed.data.message || 'Failed to fetch incidents.')
          return
        }
        const list = responses.flatMap((r) => r.data.alerts || [])
        if (!cancelled) setIncidents(list)
        console.log(`[SUCCESS: Home.js, fetchIncidents] Fetched ${list.length} incidents`)
      } catch (error) {
        console.error('[ERROR: Home.js, fetchIncidents]', error);
      }
    }
    fetchIncidents()
    return () => { cancelled = true }
  }, [isStaff])

  // Highlight an incident on the map (clicking it again clears the highlight)
  const toggleSelected = useCallback((id) => {
    setSelectedId((prev) => (prev === id ? null : id))
  }, [])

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
      <Row id='homeIncidentMapRow'>
        <Col id='homeIncidentCol1'/>
        <Col md='8' id='homeIncidentCol2'>
        {/* SHOW ALL INCIDENTS */}
        <IncidentMap
          incidents={incidents}
          selectedId={selectedId}
          onSelect={toggleSelected}
        />
        </Col>
        <Col id='homeIncidentCol3'/>
      </Row>

      </section>
      <Footer loggedIn={loggedIn} logout={logout} currentUser={currentUser}/>
    </div>
  )
}
