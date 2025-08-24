

const express=require("express");
const cors=require("cors");
const connection =require("./config/db")
const route=require("./routes/authroutes.js")
const cookieParser=require("cookie-parser")
const userRoute=require("./routes/userRoutes.js")


const allowedOrigins ='http://localhost:5173'
const app=express();
app.use(cors({origin:allowedOrigins,credentials:true}));
app.use(express.json());
app.use(cookieParser())
app.get('/',(req,res)=>{
    res.send("server running boah");
})

app.use('/api/auth',route);
app.use('/api/user',userRoute);

app.listen(5000,()=>{
    connection();
    console.log("connected to server");
})

