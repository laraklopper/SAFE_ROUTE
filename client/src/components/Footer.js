import React from 'react'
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
            <div>
                <Row>
                    <Col></Col>
                </Row>
                <Row>
                    <Col>
                        <Stack direction="horizontal" gap={3}>
      <div className="p-2">First item</div>
      <div className="p-2 ms-auto">Second item</div>
      <div className="p-2">Third item</div>
    </Stack>
                    </Col>
                </Row>
                <Row>
                    <Col>1 of 1</Col>
                </Row>

            </div>
        ):(
            <div>
                <Row>
                    <Col></Col>
                </Row>
                <Row>
                    <Col></Col>
                </Row>
                <Row>
                    <Col></Col>
                </Row>
            </div>
        )}
    </footer>
  )
}
