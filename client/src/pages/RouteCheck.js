import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function RouteCheck({loggedIn, currentUser, logout}) {
  return (
    <div>
        <Header loggedIn={loggedIn} currentUser={currentUser} heading={'ROUTE CHECK'}/>
        <Footer loggedIn={loggedIn} logout={logout}/>
    </div>
  )
}
