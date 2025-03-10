import React, {useEffect} from 'react'

const Navbar = ({color}) => {

 // Case 1 : Run on every render
 useEffect(() => {
  alert("I will run on every render")
})
// Case 2 : Run on 1st render

useEffect(() => {
alert("Hey welcome to my page . This is the first render")
}, [])

// Case 2 : Run on 1st render


useEffect(() => {
  alert("Hey i am runing cause the color was chnaged")
}, [color])

//example for cleanup function if the nav bar is taken out from app.jsx then cleanup will run

useEffect(() => {
  alert("Hey welcome to my page . This is the first render of app.jxs")
  return()=>{
    alert("components was unmounted")
  }
  }, [])
  


  return (
    <div>
        <nav>
          i am a nav bar {color} 
        </nav>
      
    </div>
  )
}

export default Navbar
