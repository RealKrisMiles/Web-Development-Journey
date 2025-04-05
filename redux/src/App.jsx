import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import { useSelector,useDispatch } from 'react-redux'
import { decrement,increment,incrementByAmount } from './redux/counter/CounterSlice'





function App() {
  const count = useSelector((state)=>state.counter.value)
  const dispatch = useDispatch()
 
  return (
    <>
    <Navbar/>
      <div>
        <button onClick={()=>dispatch(incrementByAmount(2))}>-</button>
        Cureely the count is {count}
        <button onclick={()=>dispatch(increment())}>+</button>
        <button onclick={()=>{dispatch(incrementByAmount(2))}}>increment</button>
      </div>
   
    </>
  )
}

export default App
