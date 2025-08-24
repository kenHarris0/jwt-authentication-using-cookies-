import React from 'react'
import Navbar from '../components/navbar.jsx'
import { useContext } from 'react'
import { Appcontext } from '../contexts/Appcontext.jsx'
const Home = () => {

  const {userdata}=useContext(Appcontext);
  return (
    <div id='home-div'>
        <Navbar/>
        <h2>WELCOME {userdata?userdata.name:'developer'} to our  HOME PAGE!!!</h2>
      
    </div>
  )
}

export default Home
