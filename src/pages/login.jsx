import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
    
    const[form,setForm]=useState({email:"",password:""})
    const navigate=useNavigate();

    function handleSubmit(e){
        e.preventDefault();
        navigate("/home")
    }

  return (
  <div
  style={{
    width: "350px",
    margin: "80px auto",
    padding: "30px",
    borderRadius: "10px",
    background: "#fafafa",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
    textAlign: "center"
  }}
>

        <form onSubmit={handleSubmit}>

               <input  style={{
    width: "100%",
    padding: "12px",
    margin: "12px 0",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontSize: "16px",
    outline: "none",
    transition: "0.2s",
    boxSizing: "border-box"
  }}         type='email' placeholder='Email' value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} required/>
           
               <input  style={{
                   width:"100%",
                   padding:"12px",
                   margin:"12px 0",
                   border: "1px solid #ccc",
                   borderRadius: "8px",
                   fontSize: "16px",
                   outline: "none",
                   transition: "0.2s",
                   boxSizing: "border-box"
               }}type='password' placeholder='Password' value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})}required/>
               <button type='submit'>Login</button>

        </form>
      
    </div>
  )
}

export default Login
