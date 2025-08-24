
const mongoose=require("mongoose")

const newSchema=new mongoose.Schema(
    {
        name:{
            type:String,
            required:true
        },
        email:{
            type:String,
            required:true,
            unique:true
        },
        password:{
            type:String,
            required:true
        },
        vertifyOtp:{
            type:String,
            default:''

        },
        vertifyOtpExpiry:{
            type:Number,
            default:0
        },
        isAccountVerified:{
            type:Boolean,
            default:false
        },
        resertOtp:{
            type:String,
            default:''
        },
        resertOtpExpiry:{
            type:Number,
            default:0
        }


        

    }
)

const User= mongoose.models.user || new mongoose.model("user",newSchema);

module.exports=User;