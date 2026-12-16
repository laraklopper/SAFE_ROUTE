import React from 'react'
import '../styles/componentsCss/ReportForm.css'
import '../styles/componentsCss/FormSetup.css'
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
import {RequiredMark } from '../util/formUtil';
import { MapPin, RotateCcwIcon } from 'lucide-react';

export default function ReportForm(
  {
    newAlertData,
    setNewAlertData,
    currentUser,
    loadingAlert
  }
) {
    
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
             <Stack direction="horizontal" gap={3}>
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
            <Stack direction="horizontal" gap={3}>
              <div className="p-2">
                <label className='reportFormLabel'>ANONYMOUS:</label>
              </div>
              <div className="p-2 ms-auto">Second item</div>
              <div className="p-2">Third item</div>
            </Stack>
          </fieldset>
          {/* GROUP 2 */}
          <fieldset id='incidentGroup2'>
            <legend>Incident Details</legend>
            {/* STACK 3 */}
            <Stack gap={3}>
      <div className="p-2">First item</div>
      <div className="p-2">Second item</div>
      <div className="p-2">Third item</div>
    </Stack>
          </fieldset>
          {/* GROUP 3: */}
          <fieldset id='incidentGroup3'>
            <legend><MapPin aria-hidden='true' focusable='false'/>Incident Location</legend>
            {/* STACK 5 */}
            <Stack direction="horizontal" gap={3}>
      <div className="p-2">First item</div>
      <div className="p-2 ms-auto">Second item</div>
      <div className="p-2">
        <Button>

        </Button>
      </div>
    </Stack>
    {/* STACK 6 */}
     <Stack gap={3}>
      <div className="p-2">First item</div>
      <div className="p-2">Second item</div>
      <div className="p-2">Third item</div>
    </Stack>
          </fieldset>

        </div>
        <div id='incidentGroup4'>
          <Stack direction="horizontal" gap={3}>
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
