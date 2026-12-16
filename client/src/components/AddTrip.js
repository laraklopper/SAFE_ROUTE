import React from 'react'
import '../styles/componentsCss/TripForm.css'
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
export default function AddTrip() {
  return (
    <form id='addTripForm'>
        <div id='formHeaingBlock'>
            <h3 id='formHeading'>ADD TRIP/ROUTE</h3>
        </div>
        <div id='addTripInput'>
        {/* GROUP 1:username + origin + destination + alert/incidents */}
            <fieldset id='addTripGroup1'>
            
            <Stack  gap={3}>
      <div className="p-2"><label>USERNAME:</label>
      <div>
        <input
            className='input'
        />
      </div>
      </div>
      <div className="p-2" id='tripLocationBlock'>
      <div>
        <label>ORIGIN:</label>
        <input
            className='input'
        />
      </div>
      <div>
        <label>DESTINATION:</label>
        <input
            className='input'
        />
      </div>
      </div>
      {/* <div className="p-2">
        <label>INCIDENT/ALERTS:</label>
      </div> */}
    </Stack>
       


            </fieldset>
            {/* GROUP 2: TRANSPORT METHOD */}
            <fieldset id='addTripGroup2'>
 <Stack  gap={3}>
      <div className="p-2">
        <label>TRANSPORT METHOD</label>
        <select>
            <option>SELECT</option>
        </select>
      </div>
      {/* PUBLIC/PRIVATE */}
      <div className="p-2">public</div>
      <div className="p-2">private</div>
    </Stack>
            </fieldset>
            {/* GROUP 3: STATUS + TIME + DISTANCE */}
            <fieldset id='addTripGroup3'>
                   <Stack gap={3}>
      <div className="p-2">
        <label>STATUS:</label>
      </div>
      <div className="p-2">
        <label>TIME:</label>
      </div>
      <div className="p-2">
        <label>DISTANCE:</label>
      </div>
    </Stack>
            

            </fieldset>
        </div>
        <div>
              <Stack direction="horizontal" gap={3}>
      <div className="p-2">First item</div>
      <div className="p-2 ms-auto">
        <Button
        variant='light'>
            Submit
        </Button>
      </div>
      <div className="vr" />
      <div className="p-2">
        <Button>
            CLEAR
        </Button>
      </div>
    </Stack>
        </div>

    </form>
  )
}
