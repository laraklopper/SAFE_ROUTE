import React from 'react'
import '../styles/pagesCss/ManageUsers.css'
import '../styles/componentsCss/TableLayout.css'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Header from '../components/Header'
import Footer from '../components/Footer'
import UserPanal from '../components/UserPanal';

export default function ManageUsers(
    {
        loggedIn, 
        currentUser,
        logout
    }
) {
  return (
    <div id='pageContainer'>
        <Header currentUser={currentUser} loggedIn={loggedIn} heading={'MANAGE USERS'}/>
        <section id='userListSection'>
           <Row id='userListRow'>
        <Col id='userListCol1'/>
        <Col md={10} id='userListCol2'>
          <div id='usersTableWrapper'>
            <table id='usersTable'>
              <thead>
                <tr>
                  <th colSpan={6}><h5 className='tableHeading'>USERS</h5></th>
                </tr>
                <tr>
                  <th>#</th>
                  <th>USERNAME</th>
                  <th>EMAIL</th>
                  <th>ROLE</th>
                  <th>VERIFIED REPORTS</th>
                  <th>
                    {/* BUTTONS */}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>#</td>
                  <td>username</td>
                  <td>email</td>
                  <td>role</td>
                  <td>verifiedReports</td>
                  <td><div className='btnDiv'>
                    <Button
                    variant='light'
                    id='viewItembtn'>
                      VIEW
                    </Button>
                  </div></td>
                </tr>
              </tbody>
            </table>
          </div>
        </Col>
        <Col id='userListCol3'/>
      </Row>
      {/* PANAL */}
      <div id='selectedUserPanal'>
        <Row id='selectedUserPanalRow'>
          <Col id='selectedUserPanalCol'>
            <UserPanal/>
          </Col>
        </Row>
      </div>
        </section>
        <Footer logout={logout} loggedIn={loggedIn} currentUser={currentUser}/>
    </div>
  )
}
