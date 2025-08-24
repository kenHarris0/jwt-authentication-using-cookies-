const express=require("express")
const router=express.Router();
const{login,logout,register,sendVerifyotp,VerifyEmail,isAuthenticated,resetPasswordOtp,resetPassword} =require("../controllers/controller")
const authRoutes=require("../middlewares/userAuth");

router.post('/login',login);
router.post('/register',register);
router.post('/logout',logout);
router.post('/send-verify-otp',authRoutes,sendVerifyotp);
router.post('/verify-email',authRoutes,VerifyEmail);
router.post('/is-auth',authRoutes,isAuthenticated);
router.post('/send-reset-otp',resetPasswordOtp);
router.post('/reset-password',resetPassword);


module.exports=router;