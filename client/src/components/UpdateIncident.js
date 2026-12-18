import React from 'react'
import '../styles/componentsCss/UpdateReport.css';
import '../styles/componentsCss/FormSetup.css';
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';

export default function UpdateIncident() {
  return (
    <form id='updateIncidentForm'>
        <div id='formHeadingBlock'>
            <h3 id='formHeading'>UPDATE INCIDENT REPORT</h3>
        </div>
        <div id='updateIncidentInput'>
        {/* GROUP 1: */}
            <fieldset id='updateAlertGroup1'>
                
            </fieldset>
        {/* GROUP 2: */}
            <fieldset  id='updateAlertGroup2'>

            </fieldset>
            {/* GROUP 3: */}
            <fieldset  id='updateAlertGroup2'>

            </fieldset>
              {/* GROUP 4: */}
            <fieldset  id='updateAlertGroup2'>
                <Stack direction="horizontal" gap={3}>
                    <div className="p-2">First item</div>
                    <div className="p-2 ms-auto">Second item</div>
                    <div className="p-2">Third item</div>
                 </Stack>

            </fieldset>
        </div>
        <div>
            <Stack direction="horizontal" gap={3}>
      <div className="p-2">First item</div>
      <div className="p-2 ms-auto">Second item</div>
      <div className="vr" />
      <div className="p-2">
        <Button
        variant='danger'
        id='clearFormBtn'
        >
            RESET
        </Button>
      </div>
    </Stack>
        </div>

    </form>
  )
}
