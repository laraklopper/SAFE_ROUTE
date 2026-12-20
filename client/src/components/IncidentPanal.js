import React, { useState } from 'react'
import '../styles/componentsCss/Details.css'
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { dateDisplay } from '../util/dateFunctions';
import { REVIEW_STATUSES } from '../util/formUtil';
import { Trash } from 'lucide-react';
import LocationMap from './LocationMap';

export default function IncidentPanal({
  incident,
  number,// Row number in the IncidentList
  isStaff,// Moderator or admin user
  busy,
  onClose,
  onConfirm,
  onUnconfirm,
  onUpdateStatus,
  onDelete,
  toggleUpdateAlert,
  updateAlert
}) {
  const status = incident.verification?.status || 'pending'
  // Status picked in the footer select (moderator/admin only)
  const [statusChoice, setStatusChoice] = useState(status === 'pending' ? 'verified' : status)

  // Reporter name: hidden (null) for anonymous incidents unless the viewer is staff or the reporter
  const reporter = incident.reportedBy
    ? `${incident.reportedBy}${incident.isAnonymous ? ' (anonymous)' : ''}`
    : 'ANONYMOUS'

  // Only verified incidents that are not your own can be confirmed
  const canConfirm = status === 'verified' && !incident.isOwner
  const confirmTitle = incident.isOwner
    ? 'You cannot confirm your own incident'
    : status !== 'verified' ? 'Only verified incidents can be confirmed' : undefined


  return (
    <div id='incidentPanal' aria-label={`Incident ${number} details`}>
        <Stack direction="horizontal" gap={3} id='panalHeaderStack'>
            <div className="p-2">
              <span className='panalHeadingSpan'>
                <h4 className='panalIndexHead'>#{number}</h4>
                <h4 className='panalHeading'>{reporter}</h4>
              </span>
            </div>
            <div className="p-2 ms-auto">
                {incident.confirmedByMe ? (
                  <Button
                  variant='outline-dark'
                  disabled={busy}
                  onClick={() => onUnconfirm?.(incident.id)}
                  >
                    UNCONFIRM
                  </Button>
                ) : (
                  <Button
                  disabled={!canConfirm || busy}
                  title={confirmTitle}
                  onClick={() => onConfirm?.(incident.id)}
                  >
                    CONFIRM
                  </Button>
                )}
            </div>
            <div className="vr" />
            <div className="p-2">
                <Button
                variant='warning'
                id='closePanalBtn'
                onClick={onClose}
                >CLOSE</Button>

            </div>
        </Stack>
        <div id='incidentPanalBody'>
            <Stack gap={3} id='incidentBodyStack1'>
                <div className="p-2">
                    {/* DESCRIPTION */}
                    <span className='detailSpan'>
                        <p className='detailLabel'>DESCRIPTION:</p>
                        <p className='detailValue'>{incident.description}</p>
                    </span>
                </div>
                <div className="p-2">
                    {/* LOCATION */}
                    <h6 className='nestedDetailsLabel'>LOCATION:</h6>
                    <div className='nestedDetailsGroup'>
                        <span className='detailSpan'>
                        <p className='detailLabel'>LATITUDE:</p>
                        <p className='detailValue'>{incident.latitude}</p>
                    </span>
                    <span className='detailSpan'>
                        <p className='detailLabel'>LONGITUDE:</p>
                        <p className='detailValue'>{incident.longitude}</p>
                    </span>
                    </div>
                </div>
                <div className="p-2">
                {/* VERIFICATION: STATUS [PENDING | VERIFIED] */}
                <span className='detailSpan'>
                        <p className='detailLabel'>VERIFICATION STATUS:</p>
                        <p className='detailValue'>
                          {status.toUpperCase()}
                          {incident.verification?.date && ` (${dateDisplay(incident.verification.date)})`}
                        </p>
                    </span>
                </div>
            </Stack>
            <Stack gap={3} id='incidentBodyStack2'>
                <div className="p-2" id='incedentCategoryBlock'>
                    {/* CATEGORY */}
                    <span className='detailSpan'>
                        <p className='detailLabel'>CATEGORY:</p>
                        <p className='detailValue'>{incident.category}</p>
                    </span>
                </div>
                <div className="p-2" id='incidentAddressBlock'>
                    {/* ADDRESS */}
                    <h6 className='nestedDetailsLabel'>ADDRESS:</h6>
                    <div className='nestedDetailsGroup'>
                        <span className='detailSpan'>
                        <p className='detailLabel'>CITY:</p>
                        <p className='detailValue'>{incident.address?.city}</p>
                    </span>
                    <span className='detailSpan'>
                        <p className='detailLabel'>PROVINCE:</p>
                        <p className='detailValue'>{incident.address?.province}</p>
                    </span>
                    </div>
                </div>
                <div className="p-2">
                    <span className='detailSpan'>
                        <p className='detailLabel'>CONFIRMATION COUNT:</p>
                        <p className='detailValue'>{incident.confirmationCount ?? 0}</p>
                    </span>
                </div>
            </Stack>
        </div>
        {/* MAP OF THE INCIDENT LOCATION (full width) */}
        <div id='panalLocationMapRow'>
            <LocationMap incident={incident} />
        </div>
        <Stack direction="horizontal" gap={3} id='panalFooterStack'>
      <div className="p-2">
        {/* DATE THE INCIDENT HAPPENED */}
        <span className='detailSpan'>
          <p className='detailLabel'>INCIDENT DATE:</p>
          <p className='detailValue'>{dateDisplay(incident.alertDate)}</p>
        </span>
      </div>
      {/* MODERATOR + ADMIN ACTIONS */}
      {isStaff && (
        <>
          <div className="p-2 ms-auto">
            <Form.Select
            aria-label='Incident status'
            value={statusChoice}
            onChange={(e) => setStatusChoice(e.target.value)}
            disabled={busy}
            >
              {REVIEW_STATUSES.map((s) => (
                <option key={s} value={s}>{s.toUpperCase()}</option>
              ))}
            </Form.Select>
          </div>
          <div className="p-2">
            <Button
            type='button'
            id='setStatusBtn'
            variant='warning'
            disabled={busy || statusChoice === status}
            onClick={() => onUpdateStatus?.(incident.id, statusChoice)}
            >
              SET STATUS
            </Button>
          </div>
          <div className="p-2">
            <Button
            variant='warning'
            id='toggleEditAlertBtn'
            type='button'
            disabled={busy}
            onClick={toggleUpdateAlert}
            aria-pressed={updateAlert}
            aria-controls='updateIncidentPanal'
            >
               {updateAlert ? 'CLOSE FORM' : 'UPDATE ALERT'}
            </Button>
          </div>
          <div className="vr" />
          <div className="p-2">
            <Button
            variant='danger'
            id='deleteIncidentBtn'
            disabled={busy}
            onClick={() => onDelete?.(incident.id)}
            >
               <Trash/> DELETE
            </Button>
          </div>
        </>
      )}
    </Stack>
    </div>
  )
}
