import express from 'express';
import  dotenv from "dotenv"
import authRoutes from './routes/route.js';
import { connectDB } from "./lib/db.js"
import cookieParser from  "cookie-parser"
import userRoutes from "./routes/user.route.js"
import chatRoutes from "./routes/chat.route.js"

import cors from "cors"
const app=express()
dotenv.config()

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174"
]


app.use(cors({
    origin:allowedOrigins,
    credentials:true
}))

app.use(express.json())
app.use(cookieParser())

const PORT=process.env.PORT

app.use("/api/auth",authRoutes)
app.use("/api/users",userRoutes)
app.use("/api/chat",chatRoutes)



app.listen(PORT,()=>{
    console.log(`Server is running on port  ${PORT}`)
    connectDB()
})
