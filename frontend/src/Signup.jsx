import React, { useState } from 'react'
import {toast} from 'react-toastify'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Signup = () => {
    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')
    const [otp,setOtp] = useState('')
    const [step,setStep] = useState(1)
    const nav = useNavigate()

    const handleSignup = async(e) =>{
        e.preventDefault()
        try {
            await axios.post('/api/auth/signup',{email,password})
            setStep(2)
            toast.success("OTP sent to email")
        } catch (error) {
            toast.error(error.response?.data?.message)
        }
    }

    const handleVerify = async(e) =>{
        e.preventDefault()
        try {
            await axios.post('/api/auth/verify-otp',{otp})
            toast.success('Verified! logged in')
            nav('/dashboard')
        } catch (error) {
            toast.error(error.response?.data?.message)
        }
    }

    const resendOtp = async() =>{
        try {
            await axios.post('/api/auth/resend-otp')
            toast.success("New OTP sent")
        } catch (error) {
             toast.error(error.response?.data?.message)
        }
    }

    if(step === 1){
        return (
            <form onSubmit={handleSignup}>
                <h2>Signup</h2>
                <input 
                type="email"
                placeholder="enter your email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                required /><br/><br/>
                <input 
                type="password"
                placeholder="enter your password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                required /><br/><br/>
                <button type="submit">Send OTP</button>
            </form>
        )
    }
  return (
    <form onSubmit={handleVerify}>
        <h2>Enter OTP sent to {email}</h2>
        <input 
        type="text"
        placeholder="6 digit OTP"
        value={otp}
        onChange={(e)=>setOtp(e.target.value)}
        maxLength="6"
        required /><br/><br/>
        <button type="submit">Verify</button>
        <button type="button" onClick={resendOtp}>Resend OTP</button>
    </form>

  )
}

export default Signup
