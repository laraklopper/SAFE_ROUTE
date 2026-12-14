import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Notifications({loggedIn, currentUser, logout}) {
  return (
    <div id='pageContainer'>
        <Header heading={'NOTIFICATIONS'} loggedIn={loggedIn} currentUser={currentUser}/>
        <Footer loggedIn={loggedIn} logout={logout}/>
    </div>
  )
}
