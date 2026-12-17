import React from 'react'
import '../styles/componentsCss/TripForm.css'
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
import {RequiredMark} from '../util/formUtil'
import { PRIVATE_TRANSPORT, PUBLIC_TRANSPORT, TRAVEL_METHOD, TRIP_BODY, TRIP_STATUS } from '../util/travelUtil';
import { MapPinPlus, RotateCcw } from 'lucide-react';

const SAFETY_DETAILS_MAX = 500// Same limit as server/models/tripSchema.js

export default function AddTrip(
  {
    currentUser,
    newTripBody,
    setNewTripBody,
    addNewTrip,
    loadingNewTrip
  }
) {

  const handleInputChange = (event) => {
    const { name, value, type, checked } = event.target;
    const fieldValue = type === 'checkbox' ? checked : value;// Checkboxes use "checked" instead of "value"

    if (name.includes('.')) {
      const [parent, field] = name.split('.');// Split the field name into parent and child keys
      setNewTripBody((prevState) => ({
        ...prevState,
        [parent]: {
          ...prevState[parent],
          [field]: fieldValue
        }
      }))
    } else if (name === 'method') {
      // Changing the transport method clears the previously selected mode
      setNewTripBody((prev) => ({
        ...prev,
        method: fieldValue,
        public: '',
        private: ''
      }))
    } else {
      // Update normal top-level fields
      setNewTripBody((prev) => ({  // Example: date, status, time, incident
        ...prev,
        [name]: fieldValue
      }))
    }
  };

  const clearForm = () => {
    const confirmClear = window.confirm('Are you sure you want to clear the form? All entered data will be lost.');
    if (!confirmClear) return;
    setNewTripBody(TRIP_BODY)
  }
  const handleSubmit = (e) => {
    e.preventDefault()// Browser "required" validation runs before this is called
    if (loadingNewTrip) return
    addNewTrip()
  }

  return (
    <form id='addTripForm' method='POST' onSubmit={handleSubmit}>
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
                  <label className='addTripLabel' htmlFor='tripUsernameInput'>USERNAME:</label>
              <div className='inputDiv'>
                <input
                    className='input'
                    id='tripUsernameInput'
                    readOnly
                    placeholder={currentUser?.username || 'USERNAME'}
                    name='username'
                    value={currentUser?.username || ''}
                />
              </div>
              </div>
      <div className="p-2" id='addTripDateBlock'>
        <div className='inputDiv'>
        <label className='addTripLabel' htmlFor='tripDateInput'>DATE:</label>
          <input
            className='input'
            id='tripDateInput'
            type='date'
            required
            name='date'
            value={newTripBody.date}
            onChange={handleInputChange}
            aria-required='true'
          />
          <RequiredMark/>
        </div>
      </div>
    </Stack>
            </fieldset>
            {/* GROUP 2 origin + destination*/}
            <fieldset id='addTripGroup2'>
            <legend>Origin and Destination</legend>
            {/* STACK 2 */}
               <Stack direction="horizontal" gap={3} id='addTripStack2'>
                <div className="p-2" id='tripLocationBlock1'>
                  <label className='addTripLabel' htmlFor='tripOriginInput'>ORIGIN:</label>
                  <div className='inputDiv'>
                    <input
                      className='input'
                      id='tripOriginInput'
                      required
                      placeholder='ORIGIN'
                      name='tripRoute.origin'
                      value={newTripBody.tripRoute.origin}
                      onChange={handleInputChange}
                      aria-required='true'
                    />
                    <RequiredMark/>
                  </div>
                </div>
            </Stack>
            {/* STACK 3: Destination */}
            <Stack direction="horizontal" gap={3} id='addTripStack3'>
              <div className="p-2" id='tripLocationBlock2'>
                <label className='addTripLabel' htmlFor='tripDestinationInput'>DESTINATION:</label>
                <div className='inputDiv'>
                   <input
                    className='input'
                    id='tripDestinationInput'
                    required
                    placeholder='DESTINATION'
                    name='tripRoute.destination'
                    value={newTripBody.tripRoute.destination}
                    onChange={handleInputChange}
                    aria-required='true'
                  />
                  <RequiredMark/>
                </div>
              </div>
            </Stack>
            </fieldset>
            {/* GROUP 3: TRANSPORT METHOD */}
            <fieldset id='addTripGroup3'>
            <legend>Transport method and mode</legend>
            {/* STACK 4 */}
 <Stack  gap={3} id='addTripStack4'>
      <div className="p-2" id='transportMethodBlock'>
        <label className='addTripLabel' htmlFor='transportMethodSelect'>TRANSPORT METHOD:</label>
        <div className='inputDiv'>
<select
        className='input'
        id='transportMethodSelect'
        name='method'
        value={newTripBody.method}
        onChange={handleInputChange}
        required
        aria-required='true'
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
      {newTripBody.method === 'PRIVATE' && (
      <div className='selectModeDiv'>
            <p className='formText'>PRIVATE TRANSPORT</p>
        <div className='inputDiv'>
        <label className='addTripLabel' htmlFor='privateTransportModeSelect'>MODE:</label>
        <select
        className='input'
        id='privateTransportModeSelect'
        name='private'
        value={newTripBody.private}
        onChange={handleInputChange}
        required
        aria-required='true'
        >
        <option value={''}>SELECT</option>
          {PRIVATE_TRANSPORT.map((privateTrans) => (
            <option key={privateTrans} value={privateTrans}>{privateTrans}</option>
          ))}
        </select>
        <RequiredMark/>
      </div>
      </div>
      )}
      {/* DISPLAY IF METHOD IS PUBLIC */}
      {newTripBody.method === 'PUBLIC' && (
       <div className='selectModeDiv'>
        <p className='formText'>PUBLIC TRANSPORT</p>
        <div className='inputDiv'>
        <label className='addTripLabel' htmlFor='publicTransportModeSelect'>MODE:</label>
         <select
         className='input'
         id='publicTransportModeSelect'
         name='public'
         value={newTripBody.public}
         onChange={handleInputChange}
         required
         aria-required='true'
         >
          <option value={''}>SELECT</option>
          {PUBLIC_TRANSPORT.map((publicTrans) => (
            <option key={publicTrans} value={publicTrans}>{publicTrans}</option>
          ))}
        </select>
        <RequiredMark/>
        </div>
      </div>
      )}
      <div className="p-2" id='costBlock'>
          <label className='addTripLabel' htmlFor='tripCostInput'>COST (R):</label>
          <div className='inputDiv'>
            <input
              className='input'
              id='tripCostInput'
              placeholder='COST'
              type='number'
              min='0'
              step='0.01'
              name='cost'
              value={newTripBody.cost}
              onChange={handleInputChange}
              aria-required='false'
            />
          </div>
      </div>
      </div>
    </Stack>
            </fieldset>
            {/* GROUP 4: STATUS + TIME + DISTANCE */}
            <fieldset id='addTripGroup4'>
            <legend>Status, time and distance</legend>
            {/* STACK 5 */}
                   <Stack gap={3} id='addTripStack5'>
      <div className="p-2" id='tripStatusBlock'>
        <label className='addTripLabel' htmlFor='tripStatusSelect'>STATUS:</label>
        <div className='inputDiv'>
          <select
          className='input'
          id='tripStatusSelect'
          required
          name='status'
          value={newTripBody.status}
          onChange={handleInputChange}
          aria-required='true'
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
        <label className='addTripLabel' htmlFor='tripTimeInput'>TIME:</label>
        <div className='inputDiv'>
          <input
            className='input'
            id='tripTimeInput'
            type='time'
            required
            name='time'
            value={newTripBody.time}
            onChange={handleInputChange}
            aria-required='true'
          />
          <RequiredMark/>
        </div>
      </div>
      <div className="p-2" id='tripDistanceBlock'>
        <label className='addTripLabel' htmlFor='tripDistanceInput'>DISTANCE (KM):</label>
        <div className='inputDiv'>
          <input
          className='input'
          id='tripDistanceInput'
          type='number'
          min='0'
          step='0.1'
          placeholder='DISTANCE'
          name='distance'
          value={newTripBody.distance}
          onChange={handleInputChange}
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
                  <label className='addTripLabel' htmlFor='routeSafetyInput'>ROUTE SAFETY:</label>
                  <div className='inputDiv'>
                    <textarea
                      className='inputText'
                      id='routeSafetyInput'
                      rows={3}
                      maxLength={SAFETY_DETAILS_MAX}
                      placeholder='INCIDENTS/ALERTS TO BE AWARE OF'
                      name='safetyDetails'
                      value={newTripBody.safetyDetails}
                      onChange={handleInputChange}
                      aria-required='false'
                      aria-describedby='routeSafetyCount'
                    />
                    <small id='routeSafetyCount'>
                      {newTripBody.safetyDetails.length}/{SAFETY_DETAILS_MAX}
                    </small>
                  </div>
                </div>
              </Stack>
              {/* STACK 7 */}
              <Stack direction="horizontal" gap={3} id='addTripStack7'>
                <div className="p-2" id='routeCheckboxBlock'>
                  <label className='addTripLabel' htmlFor='incidentCheckbox'>INCIDENT REPORT:</label>
                  <div className='inputDiv'>
                    <input
                      type='checkbox'
                      id='incidentCheckbox'
                      name='incident'
                      checked={newTripBody.incident === true}
                      onChange={handleInputChange}
                      aria-required='false'
                    />
                  </div>
                </div>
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
        disabled={loadingNewTrip}
        aria-busy={loadingNewTrip}
        >
          {loadingNewTrip ? 'SAVING...' : 'ADD ROUTE'}<MapPinPlus aria-hidden='true' focusable='false'/>
        </Button>
      </div>
      <div className="vr" />
      <div className="p-2">
        <Button
        variant='danger'
        id='clearFormBtn'
        type='button'
        onClick={clearForm}
        disabled={loadingNewTrip}
        >
           <RotateCcw aria-hidden='true' focusable='false'/> RESET
        </Button>
      </div>
            </Stack>
        </div>

    </form>
  )
}
