import React,{useEffect} from 'react'

const NavBar = ({color}) => {
    useEffect(() => {
        alert("running on every render") 
      },)
      useEffect(() => {
        alert("running on 1st time render") 
      },[])

 

    useEffect(() => {
  alert("color was chnaged ")
}, [color])

  return (
    <div>
      i am a nav bar {color} hehe///
    </div>
  )
}

export default NavBar
