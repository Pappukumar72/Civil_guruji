import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import connectDB from './config/db.js';
import userRouter from './routes/userRouter.js';

const app = express();
const port = process.env.PORT || 4000



connectDB();

app.use(express.urlencoded({extended: true}));

app.use(express.json());



app.use(cors({
    origin:"http://localhost:5173",
    credentials: true
}))

app.get('/',(req, res) => {
    console.log("Api fetch Successfully: ")
    res.send("Api Working")
})

app.use('/api', userRouter)

// http:localhost:3000/api/add/add-user

console.log("PORT NUMBER :", port)
app.listen(port,()=>{
    console.log(`Server Started On PORT: ${port}`)
})

// import express from "express";

// const app = express();
// const port = 4000;  // you can use any free port

// // Simple API
// app.get("/", (req, res) => {
//   res.send("Hello World");
// });

// // Start server
// app.listen(port, () => {
//   console.log(`Server running on http://localhost:${port}`);
// });