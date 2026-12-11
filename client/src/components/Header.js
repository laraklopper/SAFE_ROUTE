import React from 'react'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
// import Stack from 'react-bootstrap/Stack';
import { NavLink } from 'react-router-dom';

export default function Header(
    {
        loggedIn,
        currentUser,
        heading
    }
) {
  return (
    <header>
        {loggedIn ? (
            <div className='headerPanal'>
            <Row id='headerRow1'>
                <Col md={12}/>
            </Row>
             <Row id='headerRow2'>
        <Col/>
        <Col xs={6}>
            <span>
                <h1>SAFE ROUTE SA</h1>
                <h1>{heading}</h1>
            </span>
        </Col>
        <Col></Col>
      </Row>
                 <Row id='headerRow3'>
                 <Col/>
                    <Col xs={12} md={10}>
                    <div id='navBlock'>
                        <nav className='navigation'>
                            <ul id='navbar'>
                                <li className='linkItem'>
                                    <NavLink to={'/'} className='refLink'>HOME</NavLink>
                                </li>
                                <li className='linkItem'>
                                    <NavLink to={'/about'} className='refLink'>ABOUT</NavLink>
                                </li>
                                <li className='linkItem'>
                                    <NavLink to={'/portfolio'} className='refLink'>PORTFOLIO</NavLink>
                                </li>
                            </ul>
                        </nav>
                    </div>
                    
                    </Col>
                    <Col/>
      </Row>
            </div>
        ):(
            <div className='headerPanal'></div>
        )}

    </header>
  )
}
