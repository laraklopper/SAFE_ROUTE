import React from 'react'
import '../styles/componentsCss/Header.css'
import '../styles/componentsCss/Navbar.css'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Stack from 'react-bootstrap/Stack';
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
            <span className='headingSpan'>
                <h1 className='appHeading'>SAFE ROUTE SA</h1>
                <h1 className='pageHeading'>{heading}</h1>
            </span>
        </Col>
        <Col></Col>
      </Row>
                 <Row id='headerRow3'>
                 <Col id='navCol1'/>
                    <Col xs={12} md={8} id='navCol2'>
                        <nav className='navigation'>
                            <ul id='navbar'>
                           <div id='navigationBlock'>
                           {/* NAVIGATION BAR FOR ALL LOGGED IN USERS */}
                            {currentUser && (
                                  <Stack gap={1} id='userNavigationStack'>
                                    <div className="p-2" id='navBlock1'>
                                        <li className='linkItem'>
                                            <NavLink to={'/'} className='refLink'>HOME</NavLink>
                                        </li>
                                        <li className='linkItem'>
                                            <NavLink to={'/notify'} className='refLink'>NOTIFICATIONS</NavLink>
                                        </li>
                                        <li className='linkItem'>
                                            <NavLink to={'/routeCheck'} className='refLink'>ROUTE CHECK</NavLink>
                                        </li>
                                    </div>
                                    <div className="p-2" id='navBlock'>                 
                                        <li className='linkItem'>
                                            <NavLink to={'/trips'} className='refLink'>TRIPS/ROUTES</NavLink>
                                        </li>
                                        <li className='linkItem'>
                                            <NavLink to={'/profile'} className='refLink'>PORTFOLIO</NavLink>
                                        </li>
                                    </div>
                                 </Stack>
                            )}
                             <div id='navBlock'>
                            {/* ROUTE IF USER IS ADMIN OR MODERATOR */}
                            {['admin', 'moderator'].includes(currentUser?.role) && (
                                    <li className='linkItem'>
                                        <NavLink to={'/manageReports'} className='refLink'>MANAGE REPORTS</NavLink>
                                    </li>
                            )}
                            {/* ROUTE IF USER IS ADMIN */}
                              {currentUser?.role === 'admin' && (        
                                  <li className='linkItem'>
                                        <NavLink to={'/manageUsers'} className='refLink'>USERS</NavLink>
                                    </li>
                            )}
                              </div>
                             </div>        
                            </ul>
                        </nav>
                    </Col>
                    <Col id='navCol3'/>
      </Row>
            </div>
        ):(
            <div className='headerPanal'>
                 <Row id='headerRow1'>
                <Col md={12}/>
            </Row>
             <Row id='headerRow2'>
        <Col/>
        <Col xs={6} id='headingCol2'>
            <span className='headingSpan'>
                <h1 className='appHeading'>SAFE ROUTE SA</h1>
                <h1 className='pageHeading'>{mainHeading}</h1>
            </span>
        </Col>
        <Col></Col>
      </Row>
      <Row id='headerRow3'>
        <Col id='headerNavCol1'/>
        <Col md={6} xs={6} id='headerNavCol2'>
                <nav id='navigation'>
                    <ul id='mainNavbar'>
                        <li className='linkItem'>
                            <NavLink to={'/'} className='refLink'>LOGIN</NavLink>
                        </li>
                        <li className='linkItem'>
                            <NavLink to={'/reg'} className='refLink'>REGISTER</NavLink>
                        </li>
                    </ul>
                </nav>          
        </Col>
        <Col id='headerNavCol3'/>
      </Row>
            </div>
        )}
    </header>
  )
}
