import React from 'react'
import Header from '../components/Header'
export default function Login({
  loggedIn,
  currentUser,
}) {
  return (
    <div>
      <Header loggedIn={loggedIn} currentUser={currentUser}/>

    </div>
  )
}
