import React from 'react'
import '../styles/componentsCss/Details.css'
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
export default function IncidentPanal() {
  return (
    <div id='incidentPanal'>
        <Stack direction="horizontal" gap={3} id='panalHeaderStack'>
            <div className="p-2">
              <span className='panalHeadingSpan'>
                <h4 className='panalH'>#</h4>
                 <h4 className='panalHeading'>
                    reportedBy/anonymous
                </h4>
              </span>
            </div>
            <div className="p-2 ms-auto">
                <Button>
                    CONFIRM
                </Button>
            </div>
            <div className="vr" />
            <div className="p-2">
                <Button
                variant='warning'
                id='closePanalBtn'
                >CLOSE</Button>

            </div>
        </Stack>
        <div id='incidentPanalBody'>
            <Stack gap={3} id='incidentBodyStack1'>
                <div className="p-2">
                    {/* DESCRIPTION */}
                    <span className='detailSpan'>
                        <p className='detailLabel'>DESCRIPTION:</p>
                        <p className='detailValue'></p>
                    </span>
                </div>
                <div className="p-2">
                    {/* LOCATION */}
                    <h6 className='nestedDetailsLabel'>LOCATION:</h6>
                    <div>
                        <span className='detailSpan'>
                        <p className='detailLabel'>LATITUDE:</p>
                        <p className='detailValue'></p>
                    </span>
                    <span className='detailSpan'>
                        <p className='detailLabel'>LONGITUDE:</p>
                        <p className='detailValue'></p>
                    </span>
                    </div>
                </div>
                <div className="p-2">
                {/* VERIFICATION: STATUS [PENDING | VERIFIED] */}
                <span className='detailSpan'>
                        <p className='detailLabel'>VERIFICATION STATUS:</p>
                        <p className='detailValue'></p>
                    </span>
                </div>
            </Stack>
            <Stack gap={3} id='incidentBodyStack2'>
                <div className="p-2" id='incedentCategoryBlock'>
                    {/* CATEGORY */}
                    <span className='detailSpan'>
                        <p className='detailLabel'></p>
                        <p className='detailValue'></p>
                    </span>
                </div>
                <div className="p-2" id='incidentAddressBlock'>
                    {/* ADDRESS */}
                    <h6 className='nestedDetailsLabel'>ADDRESS:</h6>
                    <div className='nestedDetailsGroup'>
                        <span className='detailSpan'>
                        <p className='detailLabel'>CITY:</p>
                        <p className='detailValue'></p>
                    </span>
                    <span className='detailSpan'>
                        <p className='detailLabel'>PROVINCE:</p>
                        <p className='detailValue'></p>
                    </span>
                    </div>
                </div>
                <div className="p-2">
                    <span className='detailSpan'>
                        <p className='detailLabel'>CONFIRMATION COUNT</p>
                        <p className='detailValue'></p>
                    </span>
                </div>
            </Stack>
        </div>
        <Stack direction="horizontal" gap={3} id='panalFooterStack'>
      <div className="p-2">First item</div>
      <div className="p-2 ms-auto">
        <Button>
            UPDATE INCIDENT
        </Button>
      </div>
      <div className="vr" />
      <div className="p-2">
        <Button
        variant='danger' 
        >
            DELETE
        </Button>
      </div>
    </Stack>

    </div>
  )
}
