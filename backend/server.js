import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import connectDB from './config/db.js'
import userRouter from './routes/userRoute.js'
import cookieParser from 'cookie-parser'
dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin:`http://localhost:5173`,
    credentials:true
}))

app.use('/api/auth',userRouter)

connectDB()

app.listen(PORT,()=>{
    console.log(`server is running on http://localhost:${PORT}`)
})