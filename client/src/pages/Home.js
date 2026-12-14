import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Home(
  {
    loggedIn,
    currentUser,
    logout
  }
) {
  return (
    <div>
      <Header currentUser={currentUser} loggedIn={loggedIn}/>
      <section>

      </section>
      <Footer loggedIn={loggedIn} logout={logout}/>
    </div>
  )
}
