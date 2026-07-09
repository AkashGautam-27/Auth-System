import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
dotenv.config();
import authRouter from "./routes/auth.router.js";
import cookieParser from "cookie-parser";


const port = process.env.PORT || 8000;
const app = express();
app.use(express.json());
app.use(cookieParser());

app.use("/api",authRouter);


app.listen(port,()=>{
    connectDB();
    console.log(`Server is running on port : ${port}`)
})