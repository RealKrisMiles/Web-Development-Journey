import React from 'react'
import { NavLink } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
        <nav>
            <ul>
                <NavLink className={(e)=>{e.isActive?"red":""}} to="/"> <li>Home</li></NavLink>
                <NavLink className={(e)=>{e.isActive?"red":""}} to="/"> <li>About</li></NavLink>
                <NavLink className={(e)=>{e.isActive?"red":""}} to="/"> <li>login</li></NavLink>
            </ul>
        </nav>
      
    </div>
  )
}

export default NavBar
