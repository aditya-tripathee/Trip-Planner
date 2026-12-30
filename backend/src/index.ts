import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/prisma.js";
import authRouter from "./routes/auth.route.js";
import cors from "cors";
import cookieParser from "cookie-parser"

dotenv.config();

// app configuration
const app = express();
const PORT = process.env.PORT || 3000;

// database connection
connectDB();

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
}));
app.use(cookieParser());



// api routes 
app.use("/api/v1/auth", authRouter);

// server
app.listen(PORT ,()=>{
    console.log(`Server is running on ${PORT}`)
});
