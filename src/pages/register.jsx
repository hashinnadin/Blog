import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Register() {
     
    const[form,setForm]=useState({name:"",email:"",password:""});
    const navigate=useNavigate()

    function handleSubmit(e){
        e.preventDefault();
        navigate("/login")
    }
  
   return (
    <div className="form-box">
         <h2 style={{color:"black"}}>Register Page</h2>

      <form onSubmit={handleSubmit}>
        <input
          className="input-box"
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <input
          className="input-box"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <input
          className="input-box"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />

        <button className="submit-btn" type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;