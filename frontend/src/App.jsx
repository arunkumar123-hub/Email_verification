import React from 'react'
import {ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Signup from './Signup'
import ProtectedRoute from './ProtectedRoute'
import axios from 'axios'

function Dashboard(){

  const handleLogout = async() =>{
    await axios.post('/api/auth/logout',{})
    window.location.href = '/'
  }
  
  return (
    <>
     <h1>Welcome to dashboard</h1>
     <button onClick={handleLogout}>Logout</button>
    </>
)}

const App = () => {
  return (
    <>
    <ToastContainer/>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Signup/>}/>
        <Route path='/dashboard' element={
          <ProtectedRoute>
            <Dashboard/>
          </ProtectedRoute>
          }/> 
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
