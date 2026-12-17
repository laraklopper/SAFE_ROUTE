import React from 'react'
import '../styles/componentsCss/TripForm.css'
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
import {RequiredMark} from '../util/formUtil'
import { PRIVATE_TRANSPORT, PUBLIC_TRANSPORT, TRAVEL_METHOD, TRIP_STATUS } from '../util/travelUtil';
import { MapPinPlus, RotateCcw } from 'lucide-react';
export default function AddTrip(
  {
    currentUser,
    newTripBody,
    setNewTripBody
  }
) {
  return (
    <form id='addTripForm' method='POST'>
        <div id='formHeaingBlock'>
            <h3 id='formHeading'>ADD TRIP/ROUTE</h3>
        </div>
        <div id='addTripInput'>
        {/* GROUP 1:username + Date */}
            <fieldset id='addTripGroup1'>
          <legend>USERNAME AND DATE</legend>
          {/* STACK 1: username + date */}
<Stack gap={3} id='addTripStack1'>
       <div className="p-2" id='tripUsernameBlock'>
                  <label className='addTripLabel'>USERNAME:</label>
              <div className='inputDiv'>
                <input
                    className='input'
                    // id=''
                    readOnly
                    required
                    placeholder={currentUser.username || 'USERNAME'}
                    name='username'
                    value={currentUser.username}
                />
                <RequiredMark/>
              </div>
              </div>
      <div className="p-2" id='addTripDateBlock'>
        
        <div className='inputDiv'>
        <label className='addTripLabel'>DATE:</label>
          <input
            className='input'
            type='date'
            required
            name='date'
            // value={}
            // onChange={}
          />
          <RequiredMark/>
        </div>
        <div></div>
      </div>
      <div className="p-2"></div>
    </Stack>
            </fieldset>
            {/* GROUP 2 origin + destination*/}
            <fieldset id='addTripGroup2'>
            <legend>Origin and Destination</legend>
            {/* STACK 2 */}
               <Stack direction="horizontal" gap={3} id='addTripStack2'>
                <div className="p-2" id='tripLocationBlock1'>
                  <label className='addTripLabel'>ORIGIN:</label>
                  <input
                    className='input'
                    // id=''
                    required
                    placeholder='ORIGIN'
                    // name=''
                    // value={}
                    // onChange={}
                  />
                </div>
                <div className="p-2 ms-auto"/>
                <div className="p-2"></div>
            </Stack>
            {/* STACK 3: Destination */}
            <Stack direction="horizontal" gap={3} id='addTripStack3'>
              <div className="p-2" id='tripLocationBlock2'>
                <label className='addTripLabel'>DESTINATION:</label>
                <div className='inputDiv'>
                   <input
                    className='input'
                    // id=''
                    placeholder='DESTINATION'
                    // name=''
                    // value={}
                    // onChange={}
                    aria-required='false'
                  />
                </div>
              </div>
              <div className="p-2 ms-auto"/>
              <div className="p-2"></div>
            </Stack>
            </fieldset>
            {/* GROUP 3: TRANSPORT METHOD */}
            <fieldset id='addTripGroup3'>
            <legend>Transport method and mode</legend>
            {/* STACK 4 */}
 <Stack  gap={3} id='addTripStack4'>
      <div className="p-2" id='transportMethodBlock'>
        <label className='addTripLabel'>TRANSPORT METHOD:</label>
        <div className='inputDiv'>
<select
        className='input'
        // name=''
        // value={}
        required
        >
            <option value={''}>SELECT</option>
            {TRAVEL_METHOD.map((method) => (
              <option key={method} value={method}>{method}</option>
            ))}
        </select>
        <RequiredMark/>
        </div>
      </div>
      {/* Conditional rendering based on transport method */}
      {/* PUBLIC/PRIVATE */}
      <div className="p-2" id='modeSelectBlock'>
      {/* DISPLAY IF METHOD IS PRIVATE */}
      <div className='selectModeDiv'>
            <p className='formText'>PRIVATE TRANSPORT</p>
        <div className='inputDiv'>
        <label className='addTripLabel'>MODE:</label>
        <select
        className='input'
        // name=''
        // value={}
        >
        <option value={''}>SELECT</option>
          {PRIVATE_TRANSPORT.map((privateTrans) => (
            <option key={privateTrans} value={privateTrans}>{privateTrans}</option>
          ))}
        </select>
        <RequiredMark/>

      </div>
      </div>
      {/* DISPLAY IF METHOD IS PUBLIC */}
       <div className='selectModeDiv'>
        <p className='formText'>PUBLIC TRANSPORT</p>
        <div className='inputDiv'>
        <label className='addTripLabel'>MODE:</label>
         <select className='input'>
          <option value={''}>SELECT</option>
          {PUBLIC_TRANSPORT.map((publicTrans) => (
            <option key={publicTrans} value={publicTrans}>{publicTrans}</option>
          ))}
        </select>
        <RequiredMark/>
        </div>
      </div>
      <div className="p-2" id='costBlock'>
          <label className='addTripLabel' htmlFor='tripCostInput'>COST:</label>
          <div className='inputDiv'>
            <input
              className='input'
              id='tripCostInput'
              placeholder='COST'
              // type=''
              // name=''
              // value={}
              // onChange={}
              // ARIA ATTRIBUTES:
              aria-required='false'
            />
          </div>
      </div>
      </div>
    </Stack>
            </fieldset>
            {/* GROUP 3: STATUS + TIME + DISTANCE */}
            <fieldset id='addTripGroup4'>
            {/* STACK 5 */}
                   <Stack gap={3} id='addTripStack5'>
      <div className="p-2" id='tripStatusBlock'>
        <label className='addTripLabel'>STATUS:</label>
        <div className='inputDiv'>
          <select
          className='input'
          required
          // id=''
          name='status'
          // value={}
          // onChange={}
          >
            <option value={''}>SELECT:</option>
            {TRIP_STATUS.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
          <RequiredMark/>
        </div>
      </div>
      <div className="p-2" id='tripTimeBlock'>
        <label className='addTripLabel'>TIME:</label>
        <div className='inputDiv'>
          <input
            className='input'
            // id=''
            required
            placeholder='TIME'
            name='time'
          />
          <RequiredMark/>
        </div>
      </div>
      <div className="p-2" id='tripDistanceBlock'>
        <label className='addTripLabel'>DISTANCE:</label>
        <div className='inputDiv'>
          <input
          className='input'
          placeholder='DISTANCE'
          // name=''
          // value={}
          aria-required='false'
          />
        </div>
      </div>
    </Stack>
            </fieldset>
            {/* GROUP 5: Optional trip safety details*/}
            <fieldset id='addTripGroup5'>
            <legend>Optional Route Safety Details</legend>
            {/* STACK 6 */}
              <Stack direction="horizontal" gap={3} id='addTripStack6'>
                <div className="p-2" id='routeSafetyBlock'>
                  <label className='addTripLabel'>ROUTE SAFETY:</label>
                  <div className='inputDiv'>
                    <textarea 
                      className='inputText' 
                      rows={3}
                        placeholder='INCIDENTS/ALERTS TO BE AWARE OF'
                      />
                  </div>
                </div>
                <div className="p-2 ms-auto"/>
                <div className="p-2"/>
              </Stack>
              {/* STACK 7 */}
              <Stack direction="horizontal" gap={3} id='addTripStack7'>
                <div className="p-2" id='routeCheckboxBlock'>
                  <label className='addTripLabel'>INCIDENT REPORT:</label>
                  <div className='inputDiv'>
                    <input
                      type='checkBox'
                      // name=''
                      // checked
                      aria-required='false'
                    />
                  </div>
                </div>
                <div className="p-2 ms-auto">Second item</div>
                <div className="p-2">Third item</div>
              </Stack>
            </fieldset>
        </div>
        {/* ======END OF INPUT======== */}
        {/* GROUP 6: */}
        <div id='addTripGroup6'>
              <Stack direction="horizontal" gap={3} id='addTripStack8'>
          <div className="p-2" id='reqInfoBlock'>
                    <RequiredMark/><p className='reqInfoText'>Indicates required information</p>
                  </div>
      <div className="p-2 ms-auto">
        <Button
        variant='light'
        id='addTripBtn'
        type='submit'
        >
          ADD ROUTE<MapPinPlus aria-hidden='true' focusable='false'/>
        </Button>
      </div>
      <div className="vr" />
      <div className="p-2">
        <Button
        variant='danger'
        id='clearFormBtn'
        // onClick={}
        // disabled={}
        // ARIA ATTRIBUTES
      
        >
           <RotateCcw aria-hidden='true' focusable='false'/> RESET
        </Button>
      </div>
            </Stack>
        </div>

    </form>
  )
}
