import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './components/NavBar'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from './components/Home'
import Login from './components/Login'
import About from './components/About'
import User from './components/uSER.JSX'

function App() {
  const router = createBrowserRouter([
    {
      path:"/",
      element: <> <NavBar/> <Home/> </>
    },
    {
      path:"/login",
      element:<> <NavBar/><Login/></>
    },
    {
      path:"/about",
      element:<> <NavBar/> <About/> </>
    },
    {
      path:"/user/:username",
      element:<> <NavBar/> <User/> </>
    }
        
  ])

  return (
    <>
   
    <RouterProvider router={router} />
    </>
  )
}

export default App
