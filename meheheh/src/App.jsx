import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [showbtn, setshowbtn] = useState(false)
  const [todos, settodos] = useState([
    {
      title:"hey",
      desc:"hello there i am 2"
    },
    {
      title:"hey2",
      desc:"hello there i am 2222"
    },
    {
      title:"he4r4y",
      desc:"hello there i am 3332"
    },
  ])



  const Todo =(todo)=>{return( <>
    <div className="todo">{todo.title}</div>
    <div className="desc">{todo.desc}</div>
    </>)}
   
  

  return (
    <>
      <div>
        <a href="https://vitejs.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      
      {/* {showbtn?<button>i will be shown only when another btn is clicked</button>:"hehe"} */}
      {showbtn &&<button>i will be shown only when another btn is clicked</button>}
      {todos.map(item=>{
        return<Todo title={item.title} desc={item.desc}/>
      })}
      <div className="card">
        <button onClick={() => setshowbtn(!showbtn)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
