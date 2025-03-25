import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './components/NavBar'

function App() {

const [todo, setTodo] = useState("")
const [todos, setTodos] = useState([])

 const handleEdit = ()=>{

 }

 const handleDelete = ()=>{

 }

 const handleAdd = ()=>{
      setTodos([...todos,{todo,isCompleted: false}])
      setTodos("")
      console.log(todos)
 }
 const handleChange = ()=>{
 
  setTodos(e.target.value)
}

  return (
    <>
    <NavBar/>
      <div className="container mx-auto my-5 p-5 bg-violet-200 rounded-xl min-h-[80vh]">
          <div className="addTodo my-5">
            <h2 className='text-lg font-bold'>Add a Todo</h2>
            <input onChange={handleChange} value={todo} className='w-80 ' type="text" name="" id="" />
            <button onclick={handleAdd} className='bg-violet-800 hover:bg-violet-950 p-3 py-1 text-white rounded-lg mx-6 text-sm font-bold'>Add</button>
          </div>
          <h1 className='text-lg font-bold'>Your Todo's</h1>
          <div className="todos">
            {todo.localeCompare(item=>{

            
            <div className="todo flex bg-slate-200 justify-around">
                <div className={item.isCompleted?"":"line-through"}>{item.todo}</div>
                <div className="button">
                  <button onclick={handleEdit} className='bg-violet-800 hover:bg-violet-950 p-3 py-1 text-white rounded-lg mx-2 text-sm font-bold' >Edit</button>
                  <button onclick={handleDelete}  className='bg-violet-800 hover:bg-violet-950 p-3 py-1 text-white rounded-lg  text-sm font-bold'>Delete</button>
                </div>
                
            </div>
            })}
          </div>
        
      </div>
    </>
  )
}

export default App
