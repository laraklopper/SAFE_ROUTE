import React from 'react'
import '../styles/componentsCss/Footer.css'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
export default function Footer(
    {
        loggedIn,
        currentUser,
        logout
    }
) {
  return (
    <footer id='footer'>
        {loggedIn ? (
            <div className='footerDiv'>
                <Row id='footerRow1'>
                    <Col id='logoutCol'>
                        <Stack direction="horizontal" gap={3} id='logoutStack'>
                            <div className="p-2">
                                <span className='footerTextSpan'>
                                    <h6 className='footerLabel'>LOGGED IN AS:</h6>
                                    <h6 className='footerValue'>{currentUser.role}</h6>
                                </span>
                            </div>
                            <div className="p-2 ms-auto"/>
                            <div className="p-2">
                                <Button
                                variant='warning'
                                onClick={logout}
                                id='logoutBtn'
                                >
                                    LOGOUT
                                </Button>
                            </div>
                        </Stack>
                    </Col>
                </Row>
                   <Row id='footerRow2'>
                
        <Col/>
        <Col xs={5}>
        <span className='copyRightSpan'>
            <h6 className='copyRightText'>© 2026 Route Guidence App. <br/> All rights reserved.</h6>
        </span>
        </Col>
        <Col/>
      </Row>
                <Row>
       
        <Col/>
      </Row>

            </div>
        ):(
            <div className='footerDiv'>
                <Row id='pageFooterRow1'>
                    <Col/>
                </Row>
                 <Row id='footerRow2'>
                
        <Col id='copyRightCol1'/>
        <Col xs={5} id='copyRightCol2'>
        <span className='copyRightSpan'>
            <h6 className='copyRightText'>© 2026 Route Guidence App. <br/> All rights reserved.</h6>
        </span>
        </Col>
        <Col id='copyRightCol3'/>
                </Row>
                <Row id='pageFooterRow3'>
                    <Col/>
                </Row>
            </div>
        )}
    </footer>
  )
}
