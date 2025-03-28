import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './components/NavBar'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import About from './components/About'
import Login from './components/Login'
import User from './components/uSER.JSX'



function App() {
const router = createBrowserRouter([
    {
        path:"/",
        element: <> <NavBar/> <Home/> </>
    },
    {
        path:"/",
        element: <> <NavBar/> <About/> </>
    },
    {
        path:"/",
        element: <> <NavBar/> <Login/> </>
    },
    {
        path:"/",
        element: <> <NavBar/> <User/> </>
    },
])




  return (
    <>
    <RouterProvider router={router} />
   
 
    </>
  )
}

export default App