import React, { useCallback, useState } from 'react'
import '../styles/componentsCss/UpdateReport.css';
import '../styles/componentsCss/FormSetup.css';
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
import { RotateCcw } from 'lucide-react';
import { ALERT_BODY, CATEGORIES, PROVINCES, RequiredMark } from '../util/formUtil';

export default function UpdateIncident(
    {
        currentUser,
        setError
    }
) {
    const [updateAlertData, setUpdateAlertData] = useState(ALERT_BODY)
    const [updating, setUpdating] = useState(false)
    // const [locating, setLocating] = useState()

    const editAlert = useCallback(async (event) => {
        event.preventDefault()
        try {
             setError(null)
            setUpdating(true)
         const token = localStorage.getItem('token')
         const response = await fetch('http://localhost:3001/alerts/updateAlert:id', {
            method: 'PATCH',
            mode: 'cors',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(updateAlertData)
         })   
         const data = await response.json().catch(() => ({}));
         if (!response.ok) {
             const errorMessage = data.message || 'Failed to update incident.'
        setError?.(errorMessage)// Store global error
        alert(errorMessage)
        return
         }
        } catch (error) {
            setError()
        } finally{
            setUpdating(false)
        }
    },[setError, setUpdating, updateAlertData])


      const handleInputChange = (event) => {
        const { name, type, checked } = event.target;// Get the input name from the changed field
        const value = type === 'checkbox' ? checked : event.target.value;// Checkboxes store true/false
        if (name.includes('.')) {// Check if the input name represents a nested object field
            const [parent, field] = name.split('.');// Split the field name into parent and child keys
            setUpdateAlertData((prevState) => ({// Update nested state without removing existing nested values
                ...prevState,
                [parent]: {// Update the parent object, such as fullName or address
                    ...prevState[parent],
                    [field]: value// Update only the specific nested field
                }
            }))
        } else {
            // Update normal top-level fields
            setUpdateAlertData((prev) => ({  // Example: username, dateOfBirth, password
                ...prev,
                [name]: value
            }))
        }
    };

    const resetForm = () => {
         const confirmClear = window.confirm('Are you sure you want to reset the form?');
        if (!confirmClear) return;// If user cancels, exit the function
        setUpdateAlertData(ALERT_BODY)
    }
  return (
    <form id='updateIncidentForm' method='PATCH' onSubmit={editAlert} aria-labelledby='formHeading' aria-busy>
        <div id='formHeadingBlock'>
            <h3 id='formHeading'>UPDATE INCIDENT REPORT</h3>
        </div>
        <div id='updateIncidentInput'>
        {/* GROUP 1: */}
            <fieldset id='updateAlertGroup1'>
            {/* STACK 1 */}
           <Stack gap={3} id='updateAlertStack1'>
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
            {/* STACK 2 */}
                <Stack gap={3} id='updateAlertStack2'>
      <div className="p-2" id='editReportCategoryBlock'>
        <label className='reportUpdateLabel'>UPDATE CATEGORY:</label>
        <div className='inputDiv'>
            <select
            className='input'
            name='category'
            value={updateAlertData.category}
            onChange={handleInputChange}
            // ARIA ATTRIBUTES
            // aria-label=''
            aria-required='false'
            >
                <option value={''}>SELECT</option>
                {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                ))}
            </select>
        </div>
      </div>
      <div className="p-2" id='editReportDescripBlock'>
        <label className='reportUpdateLabel'>UPDATE DESCRIPTION:</label>
        <div className='inputDiv'>
        <textarea
            className='inputText'
            // placeholder=''//current 
            name='description'
            value={updateAlertData.description}
            onChange={handleInputChange}
            rows={3}
            // ARIA ATTRIBUTES:
        />
        </div>
      </div>
      <div className="p-2" id='editReportDateBlock'>
      <label className='reportUpdateLabel'>DATE:</label>
        <div className='inputDiv'>
            <input
                className='input'
                id='editReportDate'
                readOnly
                type='date'
                // placeholder=''
                // name=''
                // value={}
                // ARIA ATTRIBUTES:
                // aria-label=''
                aria-required='true'
                aria-readonly='true'
            />
        </div>
      </div>
    </Stack>
            </fieldset>
            {/* GROUP 3: */}
            <fieldset  id='updateAlertGroup3'>
            {/* STACK 3 */}
             <Stack direction="horizontal" gap={3} id='updateAlertStack3'>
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
                aria-required='false'
            />
        </div>
        <div className='inputDiv'>
        {/* Longitude */}
            <input
                className='input'
                // placeholder=''
                // name=''
                // value={}
                onChange={handleInputChange}
                aria-required='false'
            />
        </div>
      </div>
      <div className="p-2 ms-auto">
        <Button
        variant='secondary'
        id='useLocationBtn'
        type='button'
        // onClick={}
        // ARIA ATTRIBUTES:
        >USE MY LOCATION</Button>
      </div>
    </Stack>
    {/* STACK 4: */}
<Stack gap={3} id='updateAlertStack4'>
      <div className="p-2" id='updateAlertCityBlock'>
        <label className='reportUpdateLabel'>CITY/TOWN:</label>
        <div className='inputDiv'>
            <input
                className='input'
                // id=''
                name='address.city'
                value={updateAlertData.address.city}
                onChange={handleInputChange}
                // ARIA ATTRIBUTES:
            // aria-label=''
            aria-required='false'
            />
        </div>
      </div>
      <div className="p-2" id='updateAlertProvinceBlock'>
        <label className='reportUpdateLabel'>UPDATE PROVINCE:</label>
            <select
            className='input'
            // id=''
            name='address.province'
            value={updateAlertData.address.province}
            onChange={handleInputChange}
            // ARIA ATTRIBUTES:
            // aria-label=''
            aria-required='false'
            >
                <option value={''}>SELECT</option>
                {PROVINCES.map((prov) => (
                    <option key={prov} value={prov}>{prov}</option>
                ))}
            </select>
      </div>
    </Stack>
            </fieldset>
        </div>
        <div id='updateAlertGroup4'>
            <Stack direction="horizontal" gap={3}>
      <div className="p-2"></div>
      <div className="p-2 ms-auto">
        <Button
        id='editIncidentBtn'
        variant='light'
        disabled={updating}
        type='submit'
        // ARIA ATTRIBUTES:
        aria-label={updating ? 'Updating Incident...': 'Update incident'}
        aria-disabled={updating}
        >
            {updating ? 'Updating Incident...': 'Update incident'}
        </Button>
      </div>
      <div className="vr" />
      <div className="p-2">
        <Button
        variant='danger'
        id='clearFormBtn'
        type='button'
        onClick={resetForm}
        disabled={updating}
        // ARIA ATTRIBUTES:
        aria-label='RESET FORM'
        aria-disabled={updating}
        >
           <RotateCcw aria-hidden='true' focusable='false'/> RESET
        </Button>
      </div>
    </Stack>
        </div>

    </form>
  )
}
