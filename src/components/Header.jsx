import React from 'react'
import Navbar from '../Home/Navbar'
import Hero from '../Home/Hero'

export default function Header() {
  return (
    <div >
        <Navbar/>
        <div className='Header'>

        <Hero/>
        </div>
    </div>
  )
}
