import axios from 'axios';
import React, { useState } from 'react';

const Registration = () => {
    const [form, setForm] = useState({ username: "", email: "", password: "" });
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };
    const hehe=()=>{

    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        if (!form.username || !form.email || !form.password) {
            setError("All fields are required");
            return;
        }

        try {
            // const response = await fetch("http://localhost:3000/user/register", {
            //     method: "POST",
            //     headers: { "Content-Type": "application/json" },
            //     body: JSON.stringify(form),
            // });
            // const result = await response.json();
     

            // if (!response.ok) {
            //     setError(result.error || "Registration failed");
            // } else {
            //     console.log(result);
            //     setForm({ username: "", email: "", password: "" });
            // } 
         
            axios.post('http://localhost:3000/user/register',form).then((res)=>{
                console.log("user registered",res)
            }).catch((err)=>{
                console.log("error has occurered",err)
            })
        } catch (err) {
            setError("Something went wrong, please try again.");
        }
    };

    return (
        <div className='flex justify-center items-center min-h-screen bg-slate-400'>
            <div className='w-full max-w-md p-8 bg-white shadow-lg rounded-lg'>
                <h2 className='text-2xl font-bold mb-6 text-center text-gray-700'>Registration</h2>
                {error && <p className="text-red-500 text-center mb-4">{error}</p>}

                <form onSubmit={handleSubmit}>
                
                    <div className='mb-4'>
                        <label htmlFor="username" className='block text-sm font-medium text-gray-700'>Username</label>
                        <input
                            onChange={handleChange}
                            type="text"
                            name="username"
                            value={form.username}
                            id="username"
                            className='mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500'
                        />
                    </div>

            
                    <div className='mb-4'>
                        <label htmlFor="email" className='block text-sm font-medium text-gray-700'>Email</label>
                        <input
                            onChange={handleChange}
                            type="email"
                            name="email"
                            value={form.email}
                            id="email"
                            className='mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500'
                        />
                    </div>

               
                    <div className='mb-4'>
                        <label htmlFor="password" className='block text-sm font-medium text-gray-700'>Password</label>
                        <input
                            onChange={handleChange}
                            type="password"
                            name="password"
                            value={form.password}
                            id="password"
                            className='mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500'
                        />
                    </div>

                    <div className='flex justify-center'>
                        <button
                            type="submit"
                            className='bg-blue-500 rounded-xl px-4 py-2 text-white font-medium text-sm hover:bg-blue-600 hover:text-white focus:ring-2 focus:ring-blue-400 focus:outline-none'
                        >
                            Sign Up
                        </button>
                    </div>
                    <div className='flex justify-center'>
                        <button onClick={hehe}
                            type="submit"
                            className='bg-blue-500 rounded-xl px-4 py-2 text-white font-medium text-sm hover:bg-blue-600 hover:text-white focus:ring-2 focus:ring-blue-400 focus:outline-none'
                        >
                            lol
                        </button>
                    </div>
                    
                </form>
            </div>
        </div>
    );
};

export default Registration;