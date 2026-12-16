import React, { useState } from 'react'
import '../styles/componentsCss/ReportForm.css'
import '../styles/componentsCss/FormSetup.css'
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
import { RequiredMark } from '../util/formUtil';

export default function ReportForm(
  {
    currentUser
  }
) {
    const [addAlertData, setAddAlertData] = useState()
  return (
    <form id='incidentReportForm'>
        <div id='formHeaingBlock'>
            <h3 id='formHeading'>REPORT INCIDENT</h3>
        </div>
        <div id='reportIncidentInput'>
        {/* GROUP1: */}
          <fieldset id='incidentGroup1'>
             <Stack direction="horizontal" gap={3}>
                <div className="p-2">
                  <label>USERNAME:</label>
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
                <div className="p-2 ms-auto">Second item</div>
                <div className="p-2">Third item</div>
             </Stack>
            <Stack direction="horizontal" gap={3}>
              <div className="p-2">First item</div>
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

              </Button>
            </div>
            <div className="vr" />
            <div className="p-2">Third item</div>
          </Stack>
        </div>
    </form>
  )
}
