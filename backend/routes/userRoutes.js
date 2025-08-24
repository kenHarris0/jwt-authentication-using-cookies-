const express=require("express")
const getUser=require("../controllers/userController")
const authRoutes=require("../middlewares/userAuth");
const Userrouter=express.Router();

Userrouter.get('/user-data',authRoutes,getUser);

module.exports=Userrouter