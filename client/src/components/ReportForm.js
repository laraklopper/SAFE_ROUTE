import React, { useState } from 'react'
import '../styles/componentsCss/ReportForm.css'
import '../styles/componentsCss/FormSetup.css'
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
import {RequiredMark } from '../util/formUtil';
import { LocateFixed, MapPin, RotateCcwIcon } from 'lucide-react';
import {CATEGORIES} from '../util/formUtil'
export default function ReportForm(
  {
    newAlertData,
    setNewAlertData,
    currentUser,
    loadingAlert
  }
) {
    const [locating, setLocating] = useState()// true while the browser looks up the location
    // const [locationMsg, setLocationMsg] = useState('')// Status message for the location lookup
    const resetForm = () => {
      const confirmClear = window.confirm('Are you sure you want to clear the form?');
        if (!confirmClear) return;// If user cancels, exit the function
        setNewAlertData('')
    }
  return (
    <form id='incidentReportForm'>
        <div id='formHeaingBlock'>
            <h3 id='formHeading'>REPORT INCIDENT</h3>
        </div>
        <div id='reportFormInput'>
        {/* GROUP1: */}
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
                <div className="p-2">Third item</div>
             </Stack>
             {/* STACK 2 */}
            <Stack direction="horizontal" gap={3} id='reportFormStack2'>
              <div className="p-2">
                <label className='reportFormLabel'>ANONYMOUS:</label>
                <input
                  type='checkbox'
                />
              </div>
              <div className="p-2 ms-auto">Second item</div>
              <div className="p-2">Third item</div>
            </Stack>
          </fieldset>
          {/* GROUP 2 */}
          <fieldset id='incidentGroup2'>
            <legend>Incident Details</legend>
            {/* STACK 3 */}
            <Stack direction="horizontal" gap={3} id='reportFormStack3'>
      <div className="p-2">
        <label className='reportFormLabel'>CATEGORY:</label>
        <div className='inputDiv'>
          <select
          className='input'
          >
            <option>SELECT</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            )) }
          </select>
        </div>
      </div>
      <div className="p-2 ms-auto">Second item</div>
      <div className="p-2">Third item</div>
    </Stack>
    {/* STACK 4 */}
    <Stack direction="horizontal" gap={3} id='reportFormStack4'>
          <div className="p-2">First item</div>
          <div className="p-2 ms-auto">Second item</div>
          <div className="p-2">Third item</div>
        </Stack>
        {/* STACK 5 */}
    <Stack direction="horizontal" gap={3} id='reportFormStack5'>
      <div className="p-2">
        <label className='reportFormLable'>DATE:</label>
        <div className='inputDiv'>
          <input
          className='input'
          // id=''
          type='date'
          required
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
      <div className="p-2">
        {/* LATITUDE */}
          <label className='reportLabel' htmlFor='reportLatitudeInput'>LATITUDE:</label>
          <div className='inputDiv'>

          </div>
      </div>
      <div className="p-2">
        {/* LONGITUDE: */}
        <label className='reportLabel' htmlFor='reportLongitudeInput'>LONGITUDE:</label>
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
                                    // name='longitude'
                                    value={newAlertData.longitude}

          />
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

        </Button>
      </div>
    </Stack>
    {/* STACK 7 */}
        <Stack direction="horizontal" gap={3} id='reportFormStack7'>
      <div className="p-2">First item</div>
      <div className="p-2 ms-auto">Second item</div>
      <div className="p-2">Third item</div>
    </Stack>
          </fieldset>
        </div>
        {/* ================= */}
        <div id='incidentGroup4'>
        {/* STACK 8 */}
          <Stack direction="horizontal" gap={3} id='reportFormStack8'>
            <div className="p-2">First item</div>
            <div className="p-2 ms-auto">
              <Button
              variant='light'
              id='addIncidentBtn'
              type='submit'
              disabled={loadingAlert}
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
