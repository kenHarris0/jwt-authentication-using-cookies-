
const User=require("../model/model.js")


const getUser= async (req, res)=>{
    const userId=req.user?.id;
    if(!userId){
        return res.status(400).json({success:false,message:"userId is required"});
    }
    try{
    const user=await User.findById(userId);
    if(!user){
        return res.status(400).json({success:false,message:"user not found"});
    }

    res.json({success:true,
        data:{
            name:user.name,
            isAccountVerified:user.isAccountVerified
        }
    })
}
catch(error){
    res.status(400).json({success:false,message:error.message})
}


}

module.exports=getUser;