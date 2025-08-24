const mongoose=require("mongoose");
const dotenv=require("dotenv")

dotenv.config();

const connecttodb= async ()=>{
    try{
        const conn= await mongoose.connect(process.env.MONGO_URI);
        console.log("connected to mongodb");
    }
    catch(err){
        console.log("failed to connect to mongodb");
    }
}

module.exports=connecttodb;