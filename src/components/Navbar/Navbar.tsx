import React from 'react'
import Navbar2 from './Navbar2'
import Navbar1 from './Navbar1'

const Navbar = () => {
  return (
    <div className='flex justify-between items-center p-4 px-6'>
        <Navbar1/>
        <Navbar2/>
    </div>
  )
}

export default Navbar