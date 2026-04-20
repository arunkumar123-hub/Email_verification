import express from 'express'
import { getMe, logout, resendOTP, signup, verifyOTP } from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';

const userRouter = express.Router();

userRouter.post('/signup',signup)
userRouter.post('/verify-otp',verifyOTP)
userRouter.post('/resend-otp',resendOTP)
userRouter.get('/me',protect,getMe)
userRouter.post('/logout',logout)

export default userRouter