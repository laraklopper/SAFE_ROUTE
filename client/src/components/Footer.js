import React from 'react'
import '../styles/componentsCss/Footer.css'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
export default function Footer(
    {
        loggedIn,
        logout
    }
) {
  return (
    <footer id='footer'>
        {loggedIn ? (
            <div className='footerDiv'>
                <Row>
                    <Col></Col>
                </Row>
                <Row>
                    <Col>
                        <Stack direction="horizontal" gap={3}>
      <div className="p-2"/>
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
                <Row>
        <Col/>
        <Col xs={5}>
        <span>
            <h6 className='copyRightText'>© 2026 Route Guidence App. <br/> All rights reserved.</h6>
        </span>
        </Col>
        <Col/>
      </Row>

            </div>
        ):(
            <div className='footerDiv'>
                <Row>
                    <Col></Col>
                </Row>
                 <Row>
                
        <Col/>
        <Col xs={5}>
        <span>
            <h6 className='copyRightText'>© 2026 Route Guidence App. <br/> All rights reserved.</h6>
        </span>
        </Col>
        <Col/>
      </Row>
                <Row>
                    <Col>
                        
                    </Col>
                </Row>
            </div>
        )}
    </footer>
  )
}
