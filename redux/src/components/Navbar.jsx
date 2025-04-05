import React from "react";
import { useSelector, useDispatch } from 'react-redux'



const Navbar=()=>{
    const count = useSelector((state)=>state.counter.value) // from redux store we bringing the count to show up

    return (
    <div>
        i am a navbar and counter is {count}
    </div>
    )
}
export default Navbar