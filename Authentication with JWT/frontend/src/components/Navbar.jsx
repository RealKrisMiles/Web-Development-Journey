import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return ( 
    <div className='bg-[#aef4ea] flex flex-wrap justify-between gap-3 p-4 '>
    <div className='font-bold flex text-xl'><div className='text-[#d853a1]'>Guardian</div><div className='text-[#5c41ca]' >Auth</div> </div>
    <div className='flex font-semibold gap-3'>
    <Link className='text-[#9a83f7] hover:text-[#b15e35]' to="/">Home</Link>
    <Link className='text-[#9a83f7] hover:text-[#b15e35]'  to="/login">Login</Link>
    <Link className='text-[#9a83f7] hover:text-[#b15e35]' to="/">Profile</Link>
    <Link className='text-[#9a83f7] hover:text-[#b15e35]' to="/registration">Register </Link>
    </div>
    </div>
  )
}

export default Navbar