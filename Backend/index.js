import express from 'express';
import cors from 'cors';   
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import connectDB from './db.js';
import authrouter from './routes/auth.route.js';
import userrouter from './routes/user.routes.js';
import 'dotenv/config';
import { askGemini } from './gemini.js';
import { handleQuery } from './controller/ai.controller.js';

// ...
dotenv.config();

const app = express();

app.use(cors({
    origin: 'http://localhost:5173',   
    credentials: true                  
}));

app.use(express.json());
app.use(cookieParser());


app.post("/api/ask", handleQuery);



const port = process.env.PORT || 5000;

connectDB();

app.use('/api/auth', authrouter);
app.use("/api/user",userrouter);
app.get("/",async(req,res)=>{

    let prompt=req.query;
    
   let data= await askGemini(prompt);
   res.json(data);


})



app.listen(port, () => {
    console.log(`server started on ${port}`);
});
