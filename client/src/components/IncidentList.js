import React, { useState } from 'react'
import '../styles/componentsCss/TableLayout.css'
import Button from 'react-bootstrap/Button';
export default function IncidentList() {
    const [selectedId, setSelectedId] = useState(null)// Id of the row the panal is open for
    const [selected, setSelected] = useState(null);
    const [loading, setLoading] = useState(true)// State variable to indicate the list is still being fetched
  return (
    <div id='incidentTableWrapper'>
        <table id='incidentTable'>
            <thead>
            <tr>
                <th colSpan={7}><h5 className='tableHeading'>REPORTED INCIDENTS:</h5></th>
            </tr>
                <tr>
                    <th>#</th>
                    <th>DATE</th>
                    <th>LOCATION</th>
                    <th>CATEGORY</th>
                    <th>CONFIRMATION <br/>COUNT</th>
                    <th>VERIFIED</th>
                    <th>{/*BUTTONS*/}</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>#</td>
                    <td>incidentDate</td>
                    <td>
                       <span className='tableDataSpan'>
                        <p className='tableTextLabel'>latiatude:</p>
                        <p className='tableTextValue'>value</p>
                       </span> 
                       <span className='tableDataSpan'>
                       <p className='tableTextLabel'>longitude:</p>
                        <p className='tableTextValue'>value</p>
                       </span>
                    </td>
                    <td>category</td>
                    <td>number</td>
                    <td>
                        <div className='tableBtnDiv'>
                        {/* DISABLED IF THE INCIDENT IS VERIFIED */}
                             <Button variant="secondary" id='verifyBtn'>VERIFY</Button>
                        </div>
                    </td>
                    <td>
                        <div className='tableBtnDiv'>
                             <Button 
                             variant="light">VIEW</Button>
                        </div>
                    </td>
                </tr>
            </tbody>
            <tfoot>
                <tr>
                    <td colSpan={7} >
                       <h6 className='tableFooter'>ONLY MODERATOR AND ADMIN USERS CAN VERIFY INCIDENTS</h6> 
                    </td>
                </tr>
             
            </tfoot>
        </table>
    </div>
  )
}
