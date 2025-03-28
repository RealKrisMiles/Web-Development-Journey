import React from 'react'
import { NavLink } from 'react-router-dom'


const NavBar = () => {
 
  return (
    <div>
        <nav>
            <ul>
                < NavLink className ={(e)=>{return e.isActive?"red":""}} to="/"> <li>home </li> </ NavLink>
                < NavLink className ={(e)=>{return e.isActive?"red":""}} to="/about"> <li>about </li> </ NavLink>
                < NavLink className ={(e)=>{return e.isActive?"red":""}} to="/login"> <li>login </li> </ NavLink>
            </ul>
        </nav>
      
    </div>
  )
}

export default NavBar
