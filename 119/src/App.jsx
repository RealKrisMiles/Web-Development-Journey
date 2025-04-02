import { useState } from 'react'
import './App.css'
import { useForm } from "react-hook-form"


 


function App() {
  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors,isSubmitting },
  } = useForm()

  const delay =(d)=>{
    return new Promise((resolve,reject)=>{
      setTimeout(() => {
        resolve()
      }, d * 1000);
    })
  }
  
  const onSubmit = async(data) => {
    // await delay(2)
    let r = await fetch("http://localhost:3000/", {method: "POST",  headers: {
      "Content-Type": "application/json", 
    }, body: JSON.stringify(data)})
    let res = await r.text()
    console.log(data,res)
    // if(data.username!=="kris"){
    //   setError("myform",{message:"your form is not is good order and its "})
    // }else if(data.username=="rachitha"){
    //   setError("blocked",{message:"she is not allowed as she cheats"})

    // }
  }

  return (
    <>
    {isSubmitting == true && <div>loading...</div> }
    <div className="container" >
      <form action="" onSubmit={handleSubmit(onSubmit)} >
        <input placeholder='username' {...register("username",{required:{value:true,message:"this field is required"},minLength:{value:3,message:"min length is 3"},maxLength:{value:8,message:"max length is 8"}})}  type="text" />
        {errors.username && <div> {errors.username.message}</div>}
        <br />
        <input placeholder='password' {...register("password",{required:{value:true,message:"this field is required"},minLength:{value:3,message:"min length is 3"}})}  type="password"/>
        {errors.password && <div> {errors.password.message}</div>}
        <br />
        
        <input disabled={isSubmitting}  type="submit" value="Submit" />
        {errors.myform && errors.myform.message}
        {errors.blocked && errors.blocked.message}
      </form>
    </div>
      
    </>
  )
}

export default App
