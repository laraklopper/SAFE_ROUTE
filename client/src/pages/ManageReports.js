import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function ManageReports(
      {
        loggedIn, 
        currentUser,
        logout
    }
) {
  return (
    <div>
        <Header currentUser={currentUser} loggedIn={loggedIn} heading={'MANAGE REPORTS'}/>
        <Footer loggedIn={loggedIn} logout={logout} currentUser={currentUser}/>
    </div>
  )
}
