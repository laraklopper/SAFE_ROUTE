import React, { useState } from 'react'
import '../styles/componentsCss/UpdateReport.css';
import '../styles/componentsCss/FormSetup.css';
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
import { LocateFixed, Map, RotateCcw } from 'lucide-react';
import { CATEGORIES, PROVINCES, RequiredMark, todayISO } from '../util/formUtil';
import LocationPicker from './LocationPicker';

// Build the form values from an incident returned by the server (toPublicJSON)
const incidentToForm = (incident) => ({
    anonymous: Boolean(incident?.isAnonymous),
    category: incident?.category || '',
    description: incident?.description || '',
    // alertDate is stored from a YYYY-MM-DD date, so the first 10 characters are that date
    date: incident?.alertDate ? String(incident.alertDate).slice(0, 10) : '',
    latitude: incident?.latitude ?? '',
    longitude: incident?.longitude ?? '',
    address: {
        city: incident?.address?.city || '',
        province: incident?.address?.province || '',
    },
})

export default function UpdateIncident({
    incident,// Incident being edited (the selected incident in RouteCheck)
    busy,// A request is in progress
    onUpdate// (id, updates) => Promise<boolean>, sends PATCH /alerts/updateAlert/:id
}) {
    const [updateAlertData, setUpdateAlertData] = useState(() => incidentToForm(incident))
    const [updating, setUpdating] = useState(false)
    const [locating, setLocating] = useState(false)// true while the browser looks up the location
    const [locationMsg, setLocationMsg] = useState('')// Status message for the location lookup
    const disabled = updating || busy

    const editAlert = async (event) => {
        event.preventDefault()
        setUpdating(true)
        try {
            await onUpdate(incident.id, updateAlertData)
        } finally {
            setUpdating(false)
        }
    }

    const handleInputChange = (event) => {
        const { name, type, checked } = event.target;// Get the input name from the changed field
        const value = type === 'checkbox' ? checked : event.target.value;// Checkboxes store true/false
        if (name.includes('.')) {// Nested field, e.g. 'address.city'
            const [parent, field] = name.split('.');
            setUpdateAlertData((prev) => ({
                ...prev,
                [parent]: {
                    ...prev[parent],
                    [field]: value// Update only the specific nested field
                }
            }))
        } else {
            setUpdateAlertData((prev) => ({
                ...prev,
                [name]: value
            }))
        }
    };

    const fillMyLocation = () => {
        if (!navigator.geolocation) {
            setLocationMsg('Location is not supported by this browser. Enter the coordinates manually.')
            return
        }
        setLocating(true)
        setLocationMsg('Finding your location...')
        navigator.geolocation.getCurrentPosition(
            (position) => {
                setUpdateAlertData((prev) => ({
                    ...prev,
                    latitude: position.coords.latitude.toFixed(6),
                    longitude: position.coords.longitude.toFixed(6)
                }))
                setLocationMsg('Location added.')
                setLocating(false)
            },
            (error) => {
                console.error('[ERROR: UpdateIncident.js, fillMyLocation]', error.message)
                setLocationMsg(error.code === error.PERMISSION_DENIED
                    ? 'Location permission denied. Enter the coordinates manually.'
                    : 'Unable to find your location. Enter the coordinates manually.')
                setLocating(false)
            },
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
        )
    }

    // Fill latitude/longitude from a click on the LocationPicker map
    const pickLocation = (latitude, longitude) => {
        setUpdateAlertData((prev) => ({ ...prev, latitude, longitude }))
        setLocationMsg('Location selected from the map.')
    }

    // Reset the form back to the incident's current values
    const resetForm = () => {
        const confirmClear = window.confirm('Are you sure you want to reset the form?');
        if (!confirmClear) return;// If user cancels, exit the function
        setUpdateAlertData(incidentToForm(incident))
        setLocationMsg('')
    }

    return (
        <form id='updateIncidentForm' method='PATCH' onSubmit={editAlert} aria-labelledby='formHeading' aria-busy={disabled}>
            <div id='formHeadingBlock'>
                <h3 id='formHeading'>UPDATE INCIDENT REPORT</h3>
            </div>
            <div id='updateIncidentInput'>
                {/* GROUP 1: REPORTER + ANONYMOUS */}
                <fieldset id='updateAlertGroup1'>
                <legend>EDIT REPORTER INPUT</legend>
                    {/* STACK 1 */}
                    <Stack gap={3} id='updateAlertStack1'>
                        <div className="p-2" id='updateAlertUsername'>
                            <label className='reportUpdateLabel' htmlFor='updateReportedByInput'>REPORTED BY:</label>
                            <div className='inputDiv'>
                                <input
                                    className='input'
                                    id='updateReportedByInput'
                                    readOnly
                                    name='reportedBy'
                                    value={incident?.reportedBy || 'ANONYMOUS'}
                                    aria-readonly='true'
                                />
                            </div>
                        </div>
                        <div className="p-2" id='updateAnonBlock'>
                            <div className='inputDiv'>
                                <label className='reportUpdateLabel' htmlFor='updateAnonymousCheckbox'>ANONYMOUS</label>
                                <input
                                    type='checkbox'
                                    id='updateAnonymousCheckbox'
                                    name='anonymous'
                                    checked={updateAlertData.anonymous}
                                    onChange={handleInputChange}
                                    aria-describedby='updateAnonMsg'
                                />
                            </div>
                            <p className='inputMsg' id='updateAnonMsg'>INCIDENT REPORTS CAN BE MADE ANONYMOUS</p>
                        </div>
                    </Stack>
                </fieldset>
                {/* GROUP 2: CATEGORY + DESCRIPTION + DATE */}
                <fieldset id='updateAlertGroup2'>
                <legend>EDIT INCIDENT DETAILS</legend>
                    {/* STACK 2 */}
                    <Stack gap={3} id='updateAlertStack2'>
                        <div className="p-2" id='editReportCategoryBlock'>
                            <label className='reportUpdateLabel' htmlFor='updateCategorySelect'>UPDATE CATEGORY:</label>
                            <div className='inputDiv'>
                                <select
                                    className='input'
                                    id='updateCategorySelect'
                                    required
                                    name='category'
                                    value={updateAlertData.category}
                                    onChange={handleInputChange}
                                    aria-required='true'
                                >
                                    <option value={''}>SELECT</option>
                                    {CATEGORIES.map((cat) => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                                <RequiredMark/>
                            </div>
                        </div>
                        <div className="p-2" id='editReportDescripBlock'>
                            <label className='reportUpdateLabel' htmlFor='updateDescriptionInput'>UPDATE DESCRIPTION:</label>
                            <div className='inputDiv'>
                                <textarea
                                    className='inputText'
                                    id='updateDescriptionInput'
                                    required
                                    placeholder='Incident Description'
                                    name='description'
                                    value={updateAlertData.description}
                                    onChange={handleInputChange}
                                    maxLength={500}
                                    rows={3}
                                    aria-required='true'
                                />
                                <RequiredMark/>
                            </div>
                        </div>
                        <div className="p-2" id='editReportDateBlock'>
                            <label className='reportUpdateLabel' htmlFor='editReportDate'>DATE:</label>
                            <div className='inputDiv'>
                                <input
                                    className='input'
                                    id='editReportDate'
                                    type='date'
                                    required
                                    max={todayISO()}
                                    name='date'
                                    value={updateAlertData.date}
                                    onChange={handleInputChange}
                                    aria-required='true'
                                />
                                <RequiredMark/>
                            </div>
                        </div>
                    </Stack>
                </fieldset>
                {/* GROUP 3: LOCATION */}
                <fieldset id='updateAlertGroup3'>
                <legend>Edit incident/alert location</legend>
                    {/* STACK 3 */}
                    <Stack direction="horizontal" id='updateAlertStack3'>
                        <div className="p-2" id='updateLocationHeadBlock'> 
                            <span className='reportUpdateLabel'>LOCATION:</span>
                        </div>
                        <div className="p-2" id='locationUpdateBlock'>
                            <div className='inputDiv'>
                                <input
                                    className='input'
                                    id='updateLatitudeInput'
                                    type='number'
                                    step='any'
                                    min={-90}
                                    max={90}
                                    required
                                    placeholder='LATITUDE'
                                    name='latitude'
                                    value={updateAlertData.latitude}
                                    onChange={handleInputChange}
                                    aria-label='Latitude'
                                    aria-required='true'
                                />
                            </div>
                            <div className='inputDiv'>
                                <input
                                    className='input'
                                    id='updateLongitudeInput'
                                    type='number'
                                    step='any'
                                    min={-180}
                                    max={180}
                                    required
                                    placeholder='LONGITUDE'
                                    name='longitude'
                                    value={updateAlertData.longitude}
                                    onChange={handleInputChange}
                                    aria-label='Longitude'
                                    aria-required='true'
                                />
                                <RequiredMark/>
                            </div>
                        </div>
                        <div className="p-2 ms-auto">
                            <Button
                                variant='secondary'
                                id='useLocationBtn'
                                type='button'
                                onClick={fillMyLocation}
                                disabled={locating || disabled}
                                aria-describedby='updateLocationMsg'
                                aria-label='Use my current location for latitude and longitude'
                            >
                                <LocateFixed size={16} aria-hidden='true' focusable='false' />
                                {locating ? 'LOCATING...' : 'USE MY LOCATION'}
                            </Button>
                        </div>
                    </Stack>
                    {/* Status message for the location lookup (read out by screen readers) */}
                    <p className='inputMsg' id='updateLocationMsg' aria-live='polite'>{locationMsg}</p>
                    {/* STACK 4 */}
                    <Stack gap={3} id='updateAlertStack4'>
                        <div className="p-2" id='updateAlertCityBlock'>
                            <label className='reportUpdateLabel' htmlFor='updateCityInput'>CITY/TOWN:</label>
                            <div className='inputDiv'>
                                <input
                                    className='input'
                                    id='updateCityInput'
                                    required
                                    minLength={2}
                                    maxLength={50}
                                    placeholder='CITY/TOWN'
                                    name='address.city'
                                    value={updateAlertData.address.city}
                                    onChange={handleInputChange}
                                    aria-required='true'
                                />
                                <RequiredMark/>
                            </div>
                        </div>
                        <div className="p-2" id='updateAlertProvinceBlock'>
                            <label className='reportUpdateLabel' htmlFor='updateProvinceSelect'>UPDATE PROVINCE:</label>
                            <div className='inputDiv'>
                                <select
                                    className='input'
                                    id='updateProvinceSelect'
                                    required
                                    name='address.province'
                                    value={updateAlertData.address.province}
                                    onChange={handleInputChange}
                                    //  ARIA ATTRIBUTES:  
                                    aria-required='true'
                                    aria-label='Update province select'
                                >
                                    <option value={''}>SELECT</option>
                                    {PROVINCES.map((prov) => (
                                        <option key={prov} value={prov}>{prov}</option>
                                    ))}
                                </select>
                                <RequiredMark/>
                            </div>
                        </div>
                        <div className='p-2'>
                            {/* LOCATION PICKER COMPONENT */}
                              <span>
                               <Map aria-hidden='true' focusable='false'/> <span className='reportUpdateLabel' id='updatePickerLabel'>SELECT COORDINATES FROM MAP:</span>
                                </span>
                            <LocationPicker
                                id='updateLocationPicker'
                                labelledBy='updatePickerLabel'
                                latitude={updateAlertData.latitude}
                                longitude={updateAlertData.longitude}
                                onPick={pickLocation}
                                disabled={locating || disabled}
                            />
                        </div>
                    </Stack>
                </fieldset>
            </div>
            {/* ======END OF INPUT========== */}
            {/* GROUP 4: BUTTONS */}
            <div id='updateAlertGroup4'>
                <Stack direction="horizontal" gap={3} id='updateAlertStack5'>
                    <div className="p-2" id='reqInfoBlock'>
                        <RequiredMark/><p className='reqInfoText'>Indicates required information</p>
                    </div>
                    <div className="p-2 ms-auto">
                        <Button
                            id='editIncidentBtn'
                            variant='light'
                            disabled={disabled || locating}
                            type='submit'
                            aria-disabled={disabled || locating}
                        >
                            {updating ? 'UPDATING INCIDENT...' : 'UPDATE INCIDENT'}
                        </Button>
                    </div>
                    <div className="vr" />
                    <div className="p-2">
                        <Button
                            variant='danger'
                            id='clearFormBtn'
                            type='button'
                            onClick={resetForm}
                            disabled={disabled}
                            aria-label='Reset form to the current incident details'
                            aria-disabled={disabled}
                        >
                            <RotateCcw aria-hidden='true' focusable='false'/> RESET
                        </Button>
                    </div>
                </Stack>
            </div>
        </form>
    )
}
