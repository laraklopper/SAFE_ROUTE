import React from 'react'
import '../styles/pagesCss/PageSetup.css'
import Header from '../components/Header'
export default function Login({
  loggedIn,
  currentUser,
}) {
  return (
    <div id='pageContainer'>
      <Header loggedIn={loggedIn} currentUser={currentUser}/>

    </div>
  )
}
