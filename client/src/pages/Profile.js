import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Profile(
  {loggedIn, currentUser, logout}
) {
  return (
    <div id='pageContainer'>
      <Header loggedIn={loggedIn} currentUser={currentUser} heading={'PROFILE'}/>
      <Footer loggedIn={loggedIn} logout={logout}/>
    </div>
  )
}
