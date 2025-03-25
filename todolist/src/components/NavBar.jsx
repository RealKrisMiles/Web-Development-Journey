import React from 'react'

const NavBar = () => {
  return (
    
        <nav className='flex justify-between bg-slate-700 text-white pt-2 pb-2'> 
        <div className="logo mr-2">
            <span className='font-bold text-xl'>Itask</span>
        </div>
            <ul className="flex gap-8 mx-9">
                <li className='hover:text-slate-400'>Home</li>
                <li className='hover:text-slate-400'>About us</li>
                <li className='hover:text-slate-400'>Options</li>
                <li className='hover:text-slate-400'>Contact Us</li>
            </ul>
        </nav>
      
    
  )
}

export default NavBar
