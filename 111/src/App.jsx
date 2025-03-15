import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './components/NavBar'

function App() {
  const [card,setcard] = useState([])

  const fetchData = async()=>{
     let a = await fetch("https://jsonplaceholder.typicode.com/posts")
     let data = await a.json()
     console.log(data)
     setcard(data)
  }
 

  useEffect(() => {
    fetchData()
  },[])
  

  return (
    <>
    <NavBar/>
    <div className="container">
      {card.map((card)=>{
          return <div className="card">
            <h1>{card.title}</h1>
            <p>{card.body}</p>
            <span>By User ID:{card.Id}</span>
            </div>
      })}
    </div>
      
    </>
  )
}

export default App
