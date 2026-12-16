import React, { useState } from 'react'
import '../styles/componentsCss/ReportForm.css'
import '../styles/componentsCss/FormSetup.css'
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
import { ALERT_BODY, RequiredMark } from '../util/formUtil';
import { RotateCcwIcon } from 'lucide-react';

export default function ReportForm(
  {
    currentUser
  }
) {
    const [addAlertData, setAddAlertData] = useState(ALERT_BODY)

    const resetForm = () => {
      const confirmClear = window.confirm('Are you sure you want to clear the form?');
        if (!confirmClear) return;// If user cancels, exit the function
        setAddAlertData(ALERT_BODY)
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
            <Stack direction="horizontal" gap={3}>
              <div className="p-2">
                <label className='reportFormLabel'>ANONYMOUS:</label>
              </div>
              <div className="p-2 ms-auto">Second item</div>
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
              >
              ADD INCIDENT

              </Button>
            </div>
            <div className="vr" />
            <div className="p-2">
              <Button
              variant='danger'
              id='clearFormBtn'>
                <RotateCcwIcon aria-hidden='true' focusable='false' fontWeight={700}/> CLEAR FORM
              </Button>
            </div>
          </Stack>
        </div>
    </form>
  )
}
