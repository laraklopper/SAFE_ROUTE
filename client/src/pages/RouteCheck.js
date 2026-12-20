import React, { useCallback, useEffect, useState } from 'react'
import '../styles/pagesCss/RouteCheck.css'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import IncidentList from '../components/IncidentList';
import IncidentPanal from '../components/IncidentPanal';
import UpdateIncident from '../components/UpdateIncident'
import { apiRequest } from '../util/api';
import { isStaffUser } from '../util/formUtil';
import IncidentMap from '../components/IncidentMap';

export default function RouteCheck({loggedIn, currentUser, logout, setError}) {
  const [incidents, setIncidents] = useState([])// Incidents shown in the list
  const [loading, setLoading] = useState(true)// The list is still being fetched
  const [selectedId, setSelectedId] = useState(null)// Id of the incident the panal is open for
  const [busy, setBusy] = useState(false)// A verify/confirm/update/delete request is in progress
  const [updateAlert, setUpdateAlert] = useState(false)
  const [showAlertList, setShowAlertList] = useState(false)

  const isStaff = isStaffUser(currentUser)
  const selectedIndex = incidents.findIndex((i) => i.id === selectedId)
  const selected = selectedIndex === -1 ? null : incidents[selectedIndex]

  // Function to fetch the incidents (moderators/admins also see pending incidents)
  const fetchIncidents = useCallback(async () => {
    setLoading(true)
    try {
      const requests = [apiRequest('/alerts/fetchIncidents')]
      if (isStaff) requests.push(apiRequest('/alerts/fetchPending'))
      const responses = await Promise.all(requests)
      const failed = responses.find((r) => !r.ok)
      if (failed) {
        alert(failed.data.message || 'Failed to fetch incidents.')
        return
      }
      // Pending incidents first, then most recent incident date first
      const list = responses
        .flatMap((r) => r.data.alerts || [])
        .sort((a, b) =>
          (a.verification.status === 'pending' ? 0 : 1) - (b.verification.status === 'pending' ? 0 : 1)
          || new Date(b.alertDate) - new Date(a.alertDate))
      setIncidents(list)
      console.log(`[SUCCESS: RouteCheck.js, fetchIncidents] Fetched ${list.length} incidents`)
    } catch (error) {
      console.error('[ERROR: RouteCheck.js, fetchIncidents]', error);//Log an error message in the console for debugging purposes
      alert('An error occurred while fetching incidents.')
    } finally {
      setLoading(false)
    }
  }, [isStaff])

  useEffect(() => {
    fetchIncidents()
  }, [fetchIncidents])

  // Shared helper for the PATCH/DELETE requests: shows the server message and
  // returns the response data, or null if the request failed
  const sendIncidentRequest = useCallback(async (path, options, label) => {
    setBusy(true)
    try {
      const { ok, data } = await apiRequest(path, options)
      if (!ok) {
        alert(data.message || `Failed to ${label} incident.`)
        return null
      }
      return data
    } catch (error) {
      console.error(`[ERROR: RouteCheck.js, ${label}]`, error);
      alert(`An error occurred while trying to ${label} the incident.`)
      return null
    } finally {
      setBusy(false)
    }
  }, [])

  // Replace an incident in the list with the updated copy from the server
  const replaceIncident = (updated) =>
    setIncidents((prev) => prev.map((i) => (i.id === updated.id ? updated : i)))

  // Moderator/admin: set the verification status (defaults to 'verified')
  const updateStatus = useCallback(async (id, status = 'verified') => {
    const data = await sendIncidentRequest(`/alerts/verify/${id}`, { method: 'PATCH', body: { status } }, 'update')
    if (data?.alert) replaceIncident(data.alert)
  }, [sendIncidentRequest])

  // Moderator/admin: edit an incident's details. Returns true if it was updated
  const updateIncident = useCallback(async (id, updates) => {
    const data = await sendIncidentRequest(`/alerts/updateAlert/${id}`, { method: 'PATCH', body: updates }, 'update')
    if (!data?.alert) return false
    replaceIncident(data.alert)
    setUpdateAlert(false)// Close the form once saved
    alert(data.message || 'Incident updated.')
    return true
  }, [sendIncidentRequest])

  // Confirm a verified incident (not your own)
  const confirmIncident = useCallback(async (id) => {
    const data = await sendIncidentRequest(`/alerts/confirm/${id}`, { method: 'PATCH' }, 'confirm')
    if (data?.alert) replaceIncident(data.alert)
  }, [sendIncidentRequest])

  // Remove your own confirmation
  const unconfirmIncident = useCallback(async (id) => {
    const data = await sendIncidentRequest(`/alerts/unconfirm/${id}`, { method: 'PATCH' }, 'unconfirm')
    if (data?.alert) replaceIncident(data.alert)
  }, [sendIncidentRequest])

  // Moderator/admin: delete an incident
  const deleteIncident = useCallback(async (id) => {
    if (!window.confirm('Are you sure you want to delete this incident? This cannot be undone.')) return
    const data = await sendIncidentRequest(`/alerts/delete/${id}`, { method: 'DELETE' }, 'delete')
    if (data) {
      setIncidents((prev) => prev.filter((i) => i.id !== id))
      setSelectedId(null)// Close the panal
      setUpdateAlert(false)
      alert(data.message || 'Incident deleted.')
    }
  }, [sendIncidentRequest])

  // Open the panal for an incident (clicking VIEW again closes it)
  const toggleSelected = useCallback((id) => {
    setSelectedId((prev) => (prev === id ? null : id))
    setUpdateAlert(false)// Close the update form when switching incidents
  }, [])

  // Close the panal (and the update form with it)
  const closePanal = useCallback(() => {
    setSelectedId(null)
    setUpdateAlert(false)
  }, [])

  const toggleIncidentList = useCallback(() => {
    setShowAlertList((prev) => !prev)
  },[])
  // Show/hide the update incident form
  const toggleUpdateAlert = useCallback(() => {
    setUpdateAlert((prev) => !prev)
  }, [])
  return (
    <div id='pageContainer'>
        <Header loggedIn={loggedIn} currentUser={currentUser} heading={'ROUTE CHECK'}/>
        <section id='routeCheckSection1'>
        <Row id='toggleIncidentListRow'>
        <Col id='toggleIncidentListCol1'/>
        <Col xs={5} id='toggleIncidentListCol2'>
          <div id='toggleAlertsBlock'>
              <Button
              variant='warning'
              id='toggleAlertsBtn'
              type='button'
              onClick={toggleIncidentList}
              // ARIA ATTRIBUTES:
              aria-pressed={showAlertList}
              aria-label={showAlertList ? 'HIDE' : 'VIEW INCIDENTS/ALERTS'}
              aria-expanded={showAlertList}
              aria-controls='incidentListPanal'
              >
              {showAlertList ? 'HIDE REPORTED INCIDENTS' : 'VIEW INCIDENTS/ALERTS'}
              </Button>

          </div>
        </Col>
        <Col id='toggleIncidentListCol3'/>
      </Row>
      {showAlertList && (
 <div id='incidentListPanal'>
          <Row id='incidentListRow'>
              {/* <Col id='incidentListCol1'/> */}
                <Col md='12' id='incidentListCol2'>
                  <div id='incidentlistDiv'>
                    <IncidentList
                      incidents={incidents}
                      loading={loading}
                      selectedId={selectedId}
                      onView={toggleSelected}
                      onVerify={updateStatus}
                      canVerify={isStaff}
                      busy={busy}
                    />
                  </div>
                </Col>
                {/* <Col id='incidentListCol3'/> */}
         </Row>
         <Row id='incidentMapRow'>
          <Col id='incidentMapCol1' />
          <Col md={'10'} id='incidentMapCol2'>
            <div id='mapDisplayBlock'>
              <IncidentMap
                incidents={incidents}
                selectedId={selectedId}
                onSelect={toggleSelected}
              />
            </div>
          </Col>
          <Col id='incidentMapCol3' />
         </Row>
        </div>
      )}
       
        {selected && (
        <div id='selectedIncidentPanal'>
          <Row id='incidentPanalRow'>
            <Col id='incidentPanalCol'>
              <IncidentPanal
                key={selected.id}// Reset the panal state when another incident is opened
                incident={selected}
                setError={setError}
                number={selectedIndex + 1}
                isStaff={isStaff}
                busy={busy}
                onClose={closePanal}
                onConfirm={confirmIncident}
                onUnconfirm={unconfirmIncident}
                onUpdateStatus={updateStatus}
                toggleUpdateAlert={toggleUpdateAlert}
                onDelete={deleteIncident}
                updateAlert={updateAlert}
              />
            </Col>
          </Row>
           {updateAlert && (
          <div id='updateIncidentPanal'>
            <Row id='updateIncidentRow'>
            <Col id='updateIncidentCol1'/>
              <Col xs={12} md={8} id='updateIncidentCol2'>
                <div id='updateIncidentFormPanal'>
                  <UpdateIncident
                    key={selected.id}// Reload the form when another incident is opened
                    incident={selected}
                    busy={busy}
                    onUpdate={updateIncident}
                  />
                </div>
        </Col>
        <Col id='updateIncidentCol3'/>
            </Row>
          </div>
        )}
        </div>
        )}
       
         </section>
        <Footer loggedIn={loggedIn} logout={logout} currentUser={currentUser}/>
    </div>
  )
}
