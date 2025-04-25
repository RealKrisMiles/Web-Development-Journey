import React from 'react'
import { useState,useEffect } from 'react'

const Login = () => {
    const [form, setForm] = useState({email:"",password:""})
    const handleChange=(e)=>{
        setForm({...form,[e.target.name]:e.target.value})
        console.log(form)
    }
    const handleSubmit = async(e)=>{
        e.preventDefault();
        const response = await fetch("http://localhost:3000/user/login",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify(form)})
        const result =await response.json()
        if(!response.ok){
            console.log(result.error)
        }
        if (response.ok) {
            console.log(result)
             setForm({  email: "", password: "" });
         }

    }
  return ( 
   <>
   <div className='flex justify-center items-center bg-slate-400'>    
    <div className='w-ful , max-w-md p-8 bg-white shadow-lg rounded-lg '>
        <h2 className='text-2xl font-bold mb-6 text-center'>Login</h2>
        <div className='mb-4'>
            <label htmlFor="email" className='block text-sm font-medium text-gray-700'>Email</label>
            <input onChange={handleChange} type="text" name="email" value={form.email} id="" className='mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500' /></div>
            <div className='mb-4'>
            <label htmlFor="email" className='block text-sm font-medium text-gray-700'>password</label>
            <input onChange={handleChange} type="text" name="password" value={form.password} id="" className='mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500' /></div>
            <div className='flex justify-center'>
                <button onClick={handleSubmit} className='bg-slate-400 rounded-xl p-2 flex justify-center font-medium text-sm text-white hover:text-black'>Login</button>
            </div>
    </div>
   </div>
   
   </>
  )
}

export default Login