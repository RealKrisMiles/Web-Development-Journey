import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './components/NavBar'

function App() {
 
  const [info, setinfo] = useState([])

  const fetchData = async () => {
    let a = await fetch("https://jsonplaceholder.typicode.com/posts")
    let data = await a.json()
    setinfo(data)
    console.log(data)
  }

  useEffect(() => {
    fetchData()
  }, [])
  

  return (
    <>
    <NavBar/>
    <div className="container "> 
      {
      info.map((items)=>{ 
       return <div key={items.id} className="card bg-slate-200 m-4">
          <h1 className="userId">{items.userId}</h1>
          <h1 className="id">{items.id}</h1>
          <h1 className="title">{items.title}</h1>
          <h1 className="body">{items.body}</h1>
          
        </div>
      })
    }</div>
  
      
    </>
  )
}

export default App
