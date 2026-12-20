import React, { useState } from 'react'
import '../styles/componentsCss/TableLayout.css'
import Button from 'react-bootstrap/Button';
import { dateDisplay } from '../util/dateFunctions';

// Show coordinates with 5 decimals (about 1 metre)
const formatCoord = (value) => (typeof value === 'number' ? value.toFixed(5) : '-')

export default function IncidentList({
    incidents = [],
    loading,
    selectedId,// Id of the row the panal is open for
    onView,
    onVerify,
    canVerify,// Only moderator and admin users can verify
    busy,
}) {
    const [verifyMsg, setVerifyMsg] = useState(false)
  return (
    <div id='incidentTableWrapper'>
      <div id='incidentTableScroll'>{/* Scrolls sideways on small screens */}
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
                    <th><span className='visually-hidden'>ACTIONS</span></th>
                </tr>
            </thead>
            <tbody aria-busy={loading}>
                {loading && (
                    <tr>
                        <td colSpan={7} aria-live='polite'>Loading incidents...</td>
                    </tr>
                )}
                {!loading && incidents.length === 0 && (
                    <tr>
                        <td colSpan={7}>No incidents reported.</td>
                    </tr>
                )}
                {!loading && incidents.map((incident, index) => {
                    const status = incident.verification?.status || 'pending'
                    const isPending = status === 'pending'
                    const isSelected = incident.id === selectedId
                    return (
                    <tr
                    key={incident.id}
                    className={[isSelected && 'selectedRow', incident.isExpired && 'expiredRow'].filter(Boolean).join(' ') || undefined}
                    >
                        <td>{index + 1}</td>
                        <td>
                            {dateDisplay(incident.alertDate)}
                            {/* Expired incidents are no longer on the live feed */}
                            {incident.isExpired && <span className='expiredTag'>EXPIRED</span>}
                        </td>
                        <td>
                           <span className='tableDataSpan'>
                            <p className='tableTextLabel'>latitude:</p>
                            <p className='tableTextValue'>{formatCoord(incident.latitude)}</p>
                           </span>
                           <span className='tableDataSpan'>
                           <p className='tableTextLabel'>longitude:</p>
                            <p className='tableTextValue'>{formatCoord(incident.longitude)}</p>
                           </span>
                        </td>
                        <td>{incident.category}</td>
                        <td>{incident.confirmationCount ?? 0}</td>
                        <td>
                            <div className='tableBtnDiv'>
                            {/* DISABLED IF THE INCIDENT IS VERIFIED */}
                                 <Button
                                 variant="secondary"
                                 className='tableBtn'
                                 id='verifyItemBtn'
                                 disabled={!canVerify || !isPending || busy}
                                 type='button'
                                 onFocus={() => setVerifyMsg(true)}
                                 onBlur={() => setVerifyMsg(false)}
                                 onClick={() => onVerify?.(incident.id)}
                                 aria-label={isPending ? `Verify incident ${index + 1}` : `Incident ${index + 1} is ${status}`}
                                 >
                                    {isPending ? 'VERIFY' : status.toUpperCase()}
                                 </Button>
                            </div>
                        </td>
                        <td>
                            <div className='tableBtnDiv'>
                                 <Button
                                 variant="light"
                                 id='viewIncidentBtn'
                                 className='tableBtn'
                                 onClick={() => onView?.(incident.id)}
                                 aria-pressed={isSelected}
                                 aria-controls='selectedIncidentPanal'
                                 >
                                    {isSelected ? 'HIDE' : 'VIEW'}
                                 </Button>
                            </div>
                        </td>
                    </tr>
                    )
                })}
            </tbody>
            {verifyMsg && (
             <tfoot>
                <tr>
                    <td colSpan={7} >
                       <h6 className='tableFooter'>ONLY MODERATOR AND ADMIN USERS CAN VERIFY INCIDENTS</h6>
                    </td>
                </tr>
            </tfoot>
            )}
        </table>
      </div>
      <div></div>
    </div>
  )
}
