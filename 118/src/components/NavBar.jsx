import React from 'react'
import { memo } from 'react'

const NavBar = ({adjective, getAdjective}) => {
    console.log("nav bar is rendered")
  return (
    <div>
        I am a {adjective} NavBar
        <button onClick={()=>getAdjective()}>{getAdjective()}</button>
    </div>
  )
}

export default memo(NavBar)