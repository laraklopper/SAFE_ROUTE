import React, { useState } from 'react'
import '../styles/componentsCss/ReportForm.css'
import '../styles/componentsCss/FormSetup.css'
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
import {PROVINCES, RequiredMark, todayISO } from '../util/formUtil';
import { LocateFixed, MapPin, RotateCcwIcon } from 'lucide-react';
import {CATEGORIES} from '../util/formUtil'
export default function ReportForm(
  {
    newAlertData,
    setNewAlertData,
    currentUser,
    loadingAlert,
    addIncident
  }
) {
    const [locating, setLocating] = useState()// true while the browser looks up the location
    const [locationMsg, setLocationMsg] = useState('')// Status message for the location lookup

     //Function to handleForm input changes
    const handleInputChange = (event) => {
        const { name, type, checked } = event.target;
        const value = type === 'checkbox' ? checked : event.target.value;
        setNewAlertData((prev) => ({
            ...prev,
            [name]: value
        }))
    }
    const resetForm = () => {
      const confirmClear = window.confirm('Are you sure you want to clear the form?');
        if (!confirmClear) return;// If user cancels, exit the function
        setNewAlertData('')
    }
    const fillMyLocation = () => {
      if(!navigator.geolocation){ 
        setLocationMsg('Location is not supported by this browser. Enter the coordinates manually.')
        return
      }
      setLocating(true)
      setLocationMsg('Finding your location...')
      navigator.geolocation.getCurrentPosition(
       (position) => {
                setNewAlertData((prev) => ({
                    ...prev,
                    latitude: position.coords.latitude.toFixed(6),
                    longitude: position.coords.longitude.toFixed(6)
                }))
                setLocationMsg('Location added.')
                setLocating(false)
            },
            (error) => {
                console.error('[ERROR: ReportForm.js, fillMyLocation]', error.message)
                setLocationMsg(error.code === error.PERMISSION_DENIED
                    ? 'Location permission denied. Enter the coordinates manually.'
                    : 'Unable to find your location. Enter the coordinates manually.')
                setLocating(false)
            },
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
      )
    }

    const handleSubmit = (e) => {
      e.preventDefault()
      addIncident()
      setLocationMsg('')
    }
  return (
    <form id='incidentReportForm' method='POST' onSubmit={handleSubmit}>
        <div id='formHeaingBlock'>
            <h3 id='formHeading'>REPORT INCIDENT</h3>
        </div>
        <div id='reportFormInput'>
        {/* GROUP1: USERNAME + OPTIONAL ANONYMOUS CHECKBOX */}
          <fieldset id='incidentGroup1'>
            <legend>User Details</legend>
            {/* STACK 1 */}
             <Stack direction="horizontal" gap={3} id='reportFormStack1'>
                <div className="p-2" id='reportedByBlock'>
                  <label className='reportFormLabel'>USERNAME:</label>
                  <div className='inputDiv'>
                    <input
                      className='input'
                      // id=''
                      required
                      readOnly
                      placeholder={currentUser.username || 'USERNAME'}
                      name='username'
                      value={currentUser.username}
                      // aria-label=''
                      aria-readonly='true'
                      aria-required='true'
                    />
                    <RequiredMark/>
                  </div>
                </div>
                <div className="p-2 ms-auto"/>
                <div className="p-2"/>
             </Stack>
             {/* STACK 2 */}
            <Stack direction="horizontal" gap={3} id='reportFormStack2'>
              <div className="p-2">
                <label className='reportFormLabel' htmlFor='anonymousCheckbox'>ANONYMOUS:</label>
                <input
                  type='checkbox'
                  id='anonymousCheckbox'
                  name='anonymous'
                  checked={newAlertData.anonymous}
                  // ARIA ATTRIBUTES:
                  aria-required='false'
                />
              </div>
              <div className="p-2 ms-auto"/>
              <div className="p-2">
                <p className='inputMsg'>INCIDENT REPORTS CAN BE MADE ANONYMOUS</p>
              </div>
            </Stack>
          </fieldset>
          {/* GROUP 2: Incident details: CATEGORY + DESCRIPTION + DATE */}
          <fieldset id='incidentGroup2'>
            <legend>Incident Details</legend>
            {/* STACK 3 */}
            <Stack direction="horizontal" gap={3} id='reportFormStack3'>
      <div className="p-2" id='reportCategoryBlock'>
      {/* CATEGORY: value={newAlertData.category} */}
        <label className='reportFormLabel' htmlFor='incidentCategorySelect'>CATEGORY:</label>
        <div className='inputDiv'>
          <select
          className='input'
          id='incidentCategorySelect'
          required
          name='category'
          value={newAlertData.category}
          onChange={handleInputChange}
          >
            <option>SELECT</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            )) }
          </select>
          <RequiredMark/>
        </div>
      </div>
      <div className="p-2 ms-auto"/>
      <div className="p-2"/>
    </Stack>
    {/* STACK 4 */}
    <Stack direction="horizontal" gap={3} id='reportFormStack4'>
    {/* DESCRIPTION value={newAlertData.description}*/}
          <div className="p-2" id='reportDescriptionBlock'>
            <label className='reportFormLabel' htmlFor=''>DESCRIPTION:</label>
            <div className='inputDiv'>
              <textarea
              className='inputText'
              required
              id='alertDescriptionInput'
              placeholder='Incident Description'
              name='description'
              value={newAlertData.description}
              rows={3}
              // ARIA ATTRIBUTES
              />
              <RequiredMark/>
            </div>
          </div>
          <div className="p-2 ms-auto"/>
          <div className="p-2"/>
        </Stack>
        {/* STACK 5 */}
    <Stack direction="horizontal" gap={3} id='reportFormStack5'>
      <div className="p-2" id='reportDateBlock'>
        <label className='reportFormLabel'>DATE:</label>
        <div className='inputDiv'>
          <input
          className='input'
          // id=''
          type='date'
          required
          max={todayISO()}
          name='date'
          value={newAlertData.date}
          />
          <RequiredMark/>
        </div>
      </div>
      <div className="p-2 ms-auto"/>
      <div className="p-2">
        <p className='inputMsg'>ENTER THE DATE THE INCEDENT OCCURED</p>
      </div>
    </Stack>

          </fieldset>
          {/* GROUP 3: */}
          <fieldset id='incidentGroup3'>
            <legend><MapPin aria-hidden='true' focusable='false'/>Incident Location</legend>
            {/* STACK 6 */}
            <Stack direction="horizontal" gap={3} id='reportFormStack6'>
      <div className="p-2" id='geoLocateBlock1'>
        {/* LATITUDE */}
          <label className='reportFormLabel' htmlFor='reportLatitudeInput'>LATITUDE:</label>
          <div className='inputDiv'>
          <input
            className='input'
            id='reportLatitudeInput'
            type='number'
            step='any'
            min={-90}
            max={90}
            required
            placeholder='-26.204100'
            name='latitude'
            value={newAlertData.latitude}
            // onChange={}
            // ARIA ATTRIBUTES:
            aria-required='true'
          />
          <RequiredMark/>
          </div>
      </div>
      <div className="p-2" id='geoLocateBlock2'>
        {/* LONGITUDE: */}
        <label className='reportFormLabel' htmlFor='reportLongitudeInput'>LONGITUDE:</label>
        <div className='inputDiv'>
          <input
            className='input'
             id='reportLongitudeInput'
              type='number'
              step='any'
              min={-180}
              max={180}
                required
              placeholder='28.047300'
              name='longitude'
              value={newAlertData.longitude}
              // onChange={}
          />
          <RequiredMark/>
        </div>
      </div>
      <div className="p-2 ms-auto">
        <Button
        variant='secondary'
        id='useLocationBtn'
        // onClick={}
        // disabled={}
        // ARIA ATTRIBUTES:
        aria-label='Use my current location for latitude and longitude'
        >
        <LocateFixed size={16} aria-hidden='true' focusable='false' /> 
            {locating ? 'LOCATING...' : 'USE MY LOCATION'}
        </Button>
      </div>
    </Stack>
    {/* STACK 7 */}
        <Stack direction="horizontal" gap={3} id='reportFormStack7'>
      <div className="p-2" id='reportCityBlock'>
        <label className='reportFormLabel' htmlFor='reportCityInput'>CITY/TOWN:</label>
        <div className='inputDiv'>
          <input
          className='input'
            id='reportCityInput'
            required
            placeholder='CITY/TOWN'
            name='address.city'
            value={newAlertData.address.city}
            onChange={handleInputChange}
            // ARIA ATTRIBUTES:
            // aria-label=''
            aria-required='true'
          />
          <RequiredMark/>
        </div>
      </div>
      <div className="p-2 ms-auto"/>
      <div className="p-2"/>
    </Stack>
    {/* STACK 8 */}
     <Stack direction="horizontal" gap={3} id='reportFormStack8'>
      <div className="p-2" id='reportProvBlock'>
        <label className='reportFormLabel'>PROVINCE:</label>
        <div className='inputDiv'>
            <select 
              className='input' 
              id=''
              required
              name='address.province'
              value={newAlertData.address.province}
              onChange={handleInputChange}
              >
            <option value={''}>SELECT</option>
            {PROVINCES.map((prov) => (
              <option key={prov} value={prov}>{prov}</option>
            ))}
            </select>
            <RequiredMark/>
        </div>
      </div>
      <div className="p-2 ms-auto"/>
      <div className="p-2"/>
    </Stack>
          </fieldset>
        </div>
        {/* ================= */}
        <div id='incidentGroup4'>
        {/* STACK 8 */}
          <Stack direction="horizontal" gap={3} id='reportFormStack9'>
            <div className="p-2" id='reqInfoBlock'>
              <RequiredMark/><p className='reqInfoText'>Indicates required information</p>
            </div>
            <div className="p-2 ms-auto">
              <Button
              variant='light'
              id='addIncidentBtn'
              type='submit'
              onClick={fillMyLocation}
                                disabled={locating || loadingAlert}
                                // ARIA ATTRIBUTES
              >
              {loadingAlert ? 'Adding incident...': 'ADD INCIDENT'}
              </Button>
            </div>
            <div className="vr" />
            <div className="p-2">
              <Button
              variant='danger'
              id='clearFormBtn'
              onClick={resetForm}
              type='button'
              disabled={loadingAlert}
              >
                <RotateCcwIcon aria-hidden='true' focusable='false' fontWeight={700}/> CLEAR FORM
              </Button>
            </div>
          </Stack>
        </div>
    </form>
  )
}
