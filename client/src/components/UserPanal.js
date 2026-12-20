import React from 'react'
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
export default function UserPanal() {
  return (
    <div id='userListPanal'>
          <Stack direction="horizontal" gap={3} id='panalHeaderStack'>
      <div className="p-2">First item</div>
      <div className="p-2 ms-auto">Second item</div>
      <div className="vr" />
      <div className="p-2">
        <Button
        variant='warning'
        id='closePanalBtn'
        type='button'
        // onClick={}
        >
            CLOSE
        </Button>
       
      </div>
    </Stack>
     <div id='userPanalBody'>
 <Stack gap={3}>
      <div className="p-2" id='userFullNameBlock'>
      <h6 className='nestedDetailsLabel'>FULL NAME:</h6>
      <div className='nestedUserGroup'>
        <span className='detailSpan'>
            <p className='detailLabel'>FIRST NAME:</p>
            <p className='detailValue'>user.firstName</p>
        </span>
        <span className='detailSpan'>
            <p className='detailLabel'>LAST NAME:</p>
            <p className='detailValue'>user.lastName</p>
        </span>
        </div>
      </div>
      <div className="p-2" id='userAddressBlock'>
        <h6 className='nestedDetailsLabel'>ADDRESS:</h6>
        <div className='nestedUserGroup'>
            <span className='detailSpan'>
            <p className='detailLabel'>CITY/TOWN:</p>
            <p className='detailValue'></p>

            </span>
              <span className='detailSpan'>
            <p className='detailLabel'>PROVINCE:</p>
            <p className='detailValue'></p>

            </span>
        </div>
      </div>
      <div className="p-2" id='userReputationBlock'></div>
    </Stack>
     <Stack gap={3} id='userBodyStack1'>
      <div className="p-2">
        <h6 className='nestedDetailsLabel'>CONTACT DETAILS:</h6>
        <div className='nestedUserGroup'>
            <span className='detailSpan'>
            <p className='detailLabel'>EMAIL:</p>
            <p className='detailValue'></p>
        </span>
        <span className='detailSpan'>
            <p className='detailLabel'>CONTACT NUMBER:</p>
            <p className='detailValue'></p>
        </span>
        </div>
      </div>
      <div className="p-2" id='userDOBBlock'>
        <span className='detailSpan'>
            <p className='detailLabel'>DATE OF BIRTH:</p>
            <p className='detailValue'></p>
        </span>
      </div>
      <div className="p-2">
                <span className='detailSpan'>
            <p className='detailLabel'>ROLE:</p>
            <p className='detailValue'></p>
        </span>
      </div>
    </Stack>
        </div>
    </div>
    
  )
}
