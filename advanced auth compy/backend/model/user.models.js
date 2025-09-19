import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        email:{
            type:String,
            required:true,
            unique:true
        },
        name:{
            type:String,
            required:true,
        },
        password:{
            type:String,
            required:true,
        },
        lastLogin:{
           default:null,
           type:Date,
        },
        isVerified:{
            type:Boolean,
            status:false
        },
        resetPasswordToken:String,
        resetPasswordExpiresAt:Date,
        verificationToken:String,
        verificationTokenExpiresAt:Date
    },{timestamps:true}
)
export const User = mongoose.model("User",userSchema)