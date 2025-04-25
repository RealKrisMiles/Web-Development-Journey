
import {
  createBrowserRouter,
  RouterProvider,
  Route,
  Link,
} from "react-router-dom";
import Registration from "./components/Registration";
import Login from "./components/Login";
import Home from "./components/Home";
import Profile from "./components/Profile";
import Navbar from "./components/Navbar";


export default function App() {
  const router = createBrowserRouter([
    {
      path:"/",
      element:<><Navbar/><Home/></>
    },
    {
      path:"/login",
      element:<><Navbar/><Login/></>
    },
    {
      path:"/registration",
      element:<><Navbar/><Registration/></>
    },
    {
      path:"/profile",
      element:<><Navbar/><Profile/></>
    },
  ])
  return (
<>
<div>
  <RouterProvider router={router}/>
</div>
</>
  )
}