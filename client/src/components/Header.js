import React from 'react'
import '../styles/componentsCss/Header.css'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
// import Stack from 'react-bootstrap/Stack';
import { NavLink } from 'react-router-dom';

export default function Header(
    {
        loggedIn,
        currentUser,
        mainHeading,
        heading
    }
) {
  return (
    <header id='header'>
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
         
                        <nav className='navigation'>
                            <ul id='navbar'>
                            {currentUser && (
                                <div id='navBlock'>
                                      <li className='linkItem'>
                                    <NavLink to={'/'} className='refLink'>HOME</NavLink>
                                </li>
                                <li className='linkItem'>
                                    <NavLink to={'/about'} className='refLink'>ABOUT</NavLink>
                                </li>
                                <li className='linkItem'>
                                    <NavLink to={'/portfolio'} className='refLink'>PORTFOLIO</NavLink>
                                </li>
                                </div>

                            )}
                            </ul>
                        </nav>
                    </Col>
                    <Col/>
      </Row>
            </div>
        ):(
            <div className='headerPanal'>
                 <Row id='headerRow1'>
                <Col md={12}/>
            </Row>
             <Row id='headerRow2'>
        <Col/>
        <Col xs={6}>
            <span>
                <h1>SAFE ROUTE SA</h1>
                <h1>{mainHeading}</h1>
            </span>
        </Col>
        <Col></Col>
      </Row>
      <Row>
        <Col/>
        <Col md={8} xs={12}>
            <div>
                <nav id='navBar'>
                    <ul>
                        <li className='linkItem'>
                            <NavLink to={'/'} className='refLink'>LOGIN</NavLink>
                        </li>
                        <li className='linkItem'>
                            <NavLink to={'/reg'} className='refLink'>REGISTER</NavLink>
                        </li>
                    </ul>
                </nav>
            </div>
        </Col>
        <Col>3 of 3</Col>
      </Row>
            </div>
        )}

    </header>
  )
}
