import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/prisma.js";
import authRouter from "./routes/auth.route.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// database url
connectDB();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/auth", authRouter);


app.listen(PORT ,()=>{
    console.log(`Server is running on ${PORT}`)
});