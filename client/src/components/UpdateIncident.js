import React, { useCallback, useState } from 'react'
import '../styles/componentsCss/UpdateReport.css';
import '../styles/componentsCss/FormSetup.css';
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
import { RotateCcw } from 'lucide-react';
import { ALERT_BODY, RequiredMark } from '../util/formUtil';

export default function UpdateIncident(
    {
        currentUser,
        setError
    }
) {
    const [updateAlertData, setUpdateAlertData] = useState(ALERT_BODY)

    const editAlert = useCallback(async (event) => {
        event.preventDefault()
        try {
         const token = localStorage.getItem('token')
         const response = await fetch('http://localhost:3001/alerts/updateAlert:id', {
            method: 'PATCH',
            mode: 'cors',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify()
         })   
         const data = await response.json().catch(() => ({}));
         if (!response.ok) {
            
         }
        } catch (error) {
            
        } 
    },[])
  return (
    <form id='updateIncidentForm'>
        <div id='formHeadingBlock'>
            <h3 id='formHeading'>UPDATE INCIDENT REPORT</h3>
        </div>
        <div id='updateIncidentInput'>
        {/* GROUP 1: */}
            <fieldset id='updateAlertGroup1'>
            {/* STACK 1 */}
           <Stack gap={3}>
      <div className="p-2" id='updateAlertUsername'>
            <label className='reportUpdateLabel'>USERNAME:</label>
          <div className='inputDiv'>
            <input
                className='input'
                readOnly
                placeholder={currentUser.username}
                // id=''
                name='username'
                // value={}
                // ARIA ATTRIBUTES
                // aria-label=''
                aria-required="true"
                aria-readonly='true'
            />
            <RequiredMark/>
          </div>
      </div>
      <div className="p-2" id='updateAnonBlock'>
        <div className='inputDiv'>
              <label className='reportUpdateLabel'>ANONYMOUS</label>
            <input
            type='checkbox'
                // name=''
                // checked={}
                // onChange={}
                // ARIA ATTRIBUTES:
            />
        </div>
        <p className='inputMsg'>INCIDENT REPORTS CAN BE MADE ANONYMOUS</p>
      </div>
    </Stack>
            </fieldset>
        {/* GROUP 2: */}
            <fieldset  id='updateAlertGroup2'>
                <Stack direction="horizontal" gap={3}>
      <div className="p-2">
        <label className='reportUpdateLabel'>LOCATION:</label>
      </div>
      <div className="p-2" id='locationUpdateBlock'>
        <div className='inputDiv'>
        {/* Latitude */}
            <input
                className='input'
                // placeholder=''//Current 
                // name=''
                // value={}
                // onChange={}
                
            />
        </div>
        <div className='inputDiv'>
        {/* Longitude */}
            <input
                className='input'
                // placeholder=''
                // name=''
                // value={}
                // onChange={}
            />
        </div>
      </div>
      <div className="p-2 ms-auto">
        <Button
        variant='secondary'
        id='useLocationBtn'
        type='button'
        >USE MY LOCATION</Button>
      </div>
    </Stack>
<Stack gap={3}>
      <div className="p-2" id='updateAlertCityBlock'>
        <label className='reportUpdateLabel'>CITY/TOWN:</label>
      </div>
      <div className="p-2" id='updateAlertProvinceBlock'>
        <label className='reportUpdateLabel'>UPDATE PROVINCE:</label>
      </div>
     
    </Stack>

            </fieldset>
            {/* GROUP 3: */}
            <fieldset  id='updateAlertGroup3'>

            </fieldset>
              {/* GROUP 4: */}
            <fieldset  id='updateAlertGroup4'>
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
           <RotateCcw className=''/> RESET
        </Button>
      </div>
    </Stack>
        </div>

    </form>
  )
}
