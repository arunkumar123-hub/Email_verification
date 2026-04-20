import transporter from "../config/email.js"
import userModel from "../models/userModel.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const generateOTP = () => Math.floor(100000+Math.random()*900000).toString()

const signup = async(req,res) =>{
    try {
        const { email, password } = req.body
        if( !email || !password){
            return res.status(400).json({message:"Email and password both are required"})
        }

        let user = await userModel.findOne({email})

        if(user && user.isVerified){
            return res.status(400).json({message:"User of given email is already exist"}) 
        }

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt)
        const otp = generateOTP()
        const otpExpire = new Date(Date.now() + 10*60*1000)      //10 min

        if(user){
            user.password = hashedPassword
            user.otp = otp
            user.otpExpire = otpExpire
            await user.save()
        }
        else{
            user = await userModel.create({email, password:hashedPassword, otp, otpExpire})
        }

        await transporter.sendMail({
            from:'"OTP VERIFICATION" <process.env.EMAIL_USER>',
            to: email,
            subject: "Your OTP code",
            html: `<h2>Your OTP is : ${otp}</h2><p>Valid for 10 minutes</p>`
        })

        res.cookie('verify_user',user._id.toString(),{
            httpOnly:true,
            secure:false,
            sameSite:'lax',
            maxAge: new Date(Date.now() + 15*60*1000)
        })
        
        return res.json({message:"OTP sent to email"})
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"server error"})
    }
}

const verifyOTP = async(req,res) =>{
    try {
        const {otp} = req.body
        const userId = req.cookies.verify_user

        if(!userId)  return res.status(400).json({message:"session expired. Signup again"})
        if(!otp)  return res.status(400).json({message:"otp required"})

        const user = await userModel.findById(userId)
        if(!user)  return res.status(400).json({message:"user not found"})
        if(user.isVerified)  return res.status(400).json({message:"Already verified"})
        if(user.otp !== otp)  return res.status(500).json({message:"invalid otp"})
        if(user.otpExpire < Date.now())  return res.status(500).json({message:"otp expired"})

        user.isVerified = true
        user.otp = undefined
        user.otpExpire = undefined
        await user.save()

        res.clearCookie('verify_user')

        const token = jwt.sign({id:user._id},process.env.JWT_SECRET)
        res.cookie('token',token,{
            httpOnly:true,
            secure:false,
            sameSite:'lax',
            maxAge:new Date(Date.now()+7*24*60*60*1000)
        })
        res.json({message:"Email verified"})
    } catch (error) {
        console.log(error)
         return res.status(500).json({message:"server error"})
    }
}

const resendOTP = async(req,res) =>{
    try {
        const userId = req.cookies.verify_user
        if(!userId)  return res.status(400).json({message:"session expired. signup again"})
        
        const user = await userModel.findById(userId)
        if(!user)  return res.status(400).json({message:"user not found"})
        if(user.isVerified)  return res.status(400).json({message:"Already verified"})

        const otp = generateOTP()
        user.otp = otp
        user.otpExpire = new Date(Date.now()+10*60*1000)
        await user.save()
        
        await transporter.sendMail({
            from:'"OTP VERIFICATION" <process.env.EMAIL_USER>',
            to: user.email,
            subject: "Your new OTP code",
            html: `<h2>Your new OTP is : ${otp}</h2><p>Valid for 10 minutes</p>`
        })

        res.json({message:"OTP resent"})
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Server error"})
    }
}

const getMe = async(req,res) =>{
 res.json({userId:req.user})
}

const logout = async(req,res) =>{
    res.clearCookie('token',{httpOnly:true,path:'/'})
    res.json({message:"logged out"})
} 

export { signup , verifyOTP , resendOTP ,getMe , logout}