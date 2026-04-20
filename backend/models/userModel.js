import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true},
    isVerified:{type:Boolean,default:false},
    otp:String,
    otpExpire:Date
})

const userModel = mongoose.model('User',userSchema)

export default userModel