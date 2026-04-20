import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { Navigate } from 'react-router-dom'

const ProtectedRoute = ({children}) => {
  const [auth,setAuth] = useState(null)

  useEffect(()=>{
    axios.get('/api/auth/me')
    .then(()=>setAuth(true))
    .catch(()=>setAuth(false))
  },[])

  if (auth === null) return <div>Loading...</div>
  return auth ? children : <Navigate to='/' replace />
}

export default ProtectedRoute
