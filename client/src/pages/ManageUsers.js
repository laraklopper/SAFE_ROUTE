import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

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
        <Footer logout={logout} loggedIn={loggedIn} currentUser={currentUser}/>
    </div>
  )
}
