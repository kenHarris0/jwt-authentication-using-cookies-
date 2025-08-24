const mongoose=require("mongoose")
const User=require("../model/model.js")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")
const transporter=require("../config/nodemailer.js")
const cookieParser=require("cookie-parser")
const SEND_OTP=require("../config/htmltemplates.js")
const register = async (req,res)=>{
    const{name,email,password}=req.body;
    if(!name || !email || !password){
        return res.status(400).json({success:false,message:"fields are empty"});
    }
    try{
const existuser=await User.findOne({email});
if(existuser){
    return res.status(400).json({success:false,message:"user already exists"});
}
        const hashedpswd=await bcrypt.hash(password,10);
        const newUser=new User({name,email,password:hashedpswd});
        await newUser.save();

        const token=jwt.sign({id:newUser._id},process.env.JWT_SECRET,{
            expiresIn:'7d'
        });

        res.cookie("token",token,{
            httpOnly:true,
            secure:process.env.NODE_ENV==="production",
            sameSite:process.env.NODE_ENV==="production"?'none':'strict',
            maxAge:7*24*60*60*1000
        });
        const sendvemail={
            from:process.env.SENDER_EMAIL,
            to:email,
            subject:"WELCOME TO KEN'S",
            text:`welcome ${name} to Kens official website, you have registerd with the following email id:${email}`
        }

        await transporter.sendMail(sendvemail);
        return res.json({success:true})

    }
    catch(err){
         res.status(400).json({success:false,message:"failed to register user"});
    }

}

const login=async (req,res)=>{
    const {email,password}=req.body;
    if(!email || !password){
        return  res.status(400).json({success:false,message:"missing email/pswd"});
    }
    try{
  const user=await User.findOne({email});
  if(!user){
    return  res.status(400).json({success:false,message:"no email id found"});
  }
  const isMatch= await bcrypt.compare(password,user.password);
  if(!isMatch){
    return  res.status(400).json({success:false,message:"incorrect password"});
  }

const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{
            expiresIn:'7d'
        });

        res.cookie("token",token,{
            httpOnly:true,
            secure:process.env.NODE_ENV==="production",
            sameSite:process.env.NODE_ENV==="production"?'none':'strict',
            maxAge:7*24*60*60*1000
        });

        return res.json({success:true});


    }
    catch{
         res.status(400).json({success:false,message:"failed to login user"});
    }
}

const logout=async (req,res)=>{
try{
    res.clearCookie("token",{
            httpOnly:true,
            secure:process.env.NODE_ENV==="production",
            sameSite:process.env.NODE_ENV==="production"?'none':'strict',
            maxAge:7*24*60*60*1000
        });
        res.json({success:true,message:"logged out"})
}
catch{
        res.status(400).json({success:false,message:"failed to logout"});
}


}

const sendVerifyotp=async (req,res)=>{
    const {userId}=req.body;
    try{
        const user=await User.findById(userId);
        if(user.isAccountVerified){
            return res.status(400).json({success:false,message:"account already verified"});
        }
        const otp=String(Math.floor(100000+Math.random()*900000));
        const expiryotp=Date.now()+24*60*60*1000;
        user.vertifyOtp=otp;
        user.vertifyOtpExpiry=expiryotp;
        await user.save();

const sendvemail={
            from:process.env.SENDER_EMAIL,
            to:user.email,
            subject:"account Verification ",
            // text:`welcome ${user.name} to Kens official website, you OTP is ${otp}`
            html: SEND_OTP.replace("{{otp}}", otp).replace("{{email}}", user.email)
        }

        await transporter.sendMail(sendvemail);
        return res.json({success:true})


    }
    catch(error){
res.status(400).json({success:false,message:error.message})
    }
}




const VerifyEmail=async (req,res)=>{
    const{userId,otp}=req.body

    try{
        if(!otp){
            return res.json({success:false,message:"invalid otp"});
        }
        const user=await User.findById(userId);
        if(user.isAccountVerified){
            return res.status(400).json({success:false,message:"account already verified"});
        }

        if(otp==='' || otp!==user.vertifyOtp){
            return res.status(400).json({success:false,message:"otp incorrect"});
        }
        if(user.vertifyOtpExpiry < Date.now()){
            return res.status(400).json({success:false,message:"otp expired"});
        }
        user.isAccountVerified=true;
        user.vertifyOtp='';
        user.vertifyOtpExpiry=0;

        await user.save();
        res.json({success:true,message:"email verified successfully"})



    }
    catch(error){

    }
}
// check if user is authenticated

const isAuthenticated = async (req, res)=>{
    try{
        res.json({success:true});
    }
    catch(error){
        res.status(400).json({success:false,message:"user not authenticated"});
    }
}
//for password reset otp

const resetPasswordOtp =async(req,res)=>{
const{email}=req.body;
if(!email){
    return res.status(400).json({success:false,message:"email is required"});
}
try{
    const user=await User.findOne({email});
    if(!user){
        return res.status(400).json({success:false,message:"user not found"});
    }
     const otp=String(Math.floor(100000+Math.random()*900000));
        const expiryotp=Date.now()+24*60*60*1000;
        user.resertOtp=otp;
        user.resertOtpExpiry=expiryotp;
        await user.save();

const sendvemail={
            from:process.env.SENDER_EMAIL,
            to:email,
            subject:"Password reset otp",
            // text:`welcome ${user.name} to Kens official website, your password reset OTP is ${otp}`
            html: SEND_OTP.replace("{{otp}}", otp).replace("{{email}}", email)
        }

        await transporter.sendMail(sendvemail);
        return res.json({success:true})

}
catch{
res.status(400).json({success:false,message:"UNABLE TO SEND RESET OTP"});
}

}

const resetPassword=async(req,res)=>{
    const{otp,email,newPassword}=req.body;
if(!otp || !email || !newPassword){
    return res.status(400).json({success:false,message:"all fields are required"});
}
    try{
        const user=await User.findOne({email});
         if(!user){
        return res.status(400).json({success:false,message:"user not found"});
    }
    if(otp===''|| otp!==user.resertOtp){
        return res.json({success:false,message:"invalid otp"});
    }

    if(user.resertOtpExpiry<Date.now()){
        return res.status(400).json({success:false,message:"otp expired"});
    }
    const hashedpswd=await bcrypt.hash(newPassword,10);
    user.password=hashedpswd;
    user.resertOtp='';
    user.resertOtpExpiry=0;
    await user.save();
    res.json({success:true,message:"password reset successfully"});

    }
    catch{
res.status(400).json({success:false,message:"failed to reset password"});
    }


}



module.exports={login, logout,register,sendVerifyotp,VerifyEmail,isAuthenticated,resetPasswordOtp,resetPassword};