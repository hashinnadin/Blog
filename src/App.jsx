import React from 'react'
import Register from './pages/Register.jsx'
import Login from './pages/Login.jsx'
import Home from './pages/Home.jsx'
import { Route, Routes,Link } from 'react-router-dom'
import "./App.css";

function App() {

  <ul>
    <li>Home</li>
    <li>login</li>
    <li>Register</li>
  </ul>
  return (
    <Routes>
      <Route path='/' element={< Register />} />
      <Route path='/login' element={< Login />} />
      <Route path='/home' element={< Home />} />
    </Routes>
  )
}
export default App