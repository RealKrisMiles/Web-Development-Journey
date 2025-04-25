import { User } from "../models/user.models.js"
import bcrypt from 'bcryptjs'
import crypto from 'crypto';
import CryptoJS from "crypto-js";
import { generateTokenAndSetCookie } from "../utils/generateTokenAndSetCookie.js"
import { sendVerificationEmail,sendWelcomeEmail,sendPasswordResetEmail,sendResetSuccessEmail } from "../mailtrap/email.js"


export const signup = async(req,res)=>{
    const {email,password,name} = req.body
   try {
    if(!email||!password||!name){
        return res.status(400).json({status:false,message:"All fields is required"})
    }
    const userExist = await User.findOne({email})
    if(userExist){
        return res.status(400).json({status:false ,message:"User already exist"})
    }
    const hashedPassword = await bcrypt.hash(password,10)
    const verificationToken =  Math.floor(100000+Math.random()*900000).toString();

    const user = new User ({
        email:email,
        password:hashedPassword,
        name:name,
        verificationToken:verificationToken,
        verificationTokenExpiresAt:Date.now() + 24* 60 *60*1000 //24 hours
    })
    await user.save()

    //jwt
    generateTokenAndSetCookie(res,user._id);
    await sendVerificationEmail(user.email,verificationToken)
    res.status(201).json({
        status:true,
        message:"user created sucessfully",
        user:{
            ...user._doc,
            password:undefined
        }
    })
   } catch (error) {
    res.status(400).json({status:false,message:("error has occured",error.message)})
   }
}

export const verifyEmail = async (req, res) => {
    const { code } = req.body;
    try {
        const user = await User.findOne({
            verificationToken: code,
            verificationTokenExpiresAt: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({ status: false, message: "Invalid or expired verification code" });
        }

        user.isVerified = true;
        user.verificationToken = undefined;
        user.verificationTokenExpiresAt = undefined;
        await user.save();

        // Send welcome email in a try-catch block to handle any email-sending errors
        try {
            await sendWelcomeEmail(user.email, user.name);
        } catch (emailError) {
            console.error("Error sending welcome email: ", emailError);
        }

        res.status(200).json({
            status: true,
            message: "Email has been verified",
            user: {
                ...user._doc,
                password: undefined, // Do not include the password in the response
            }
        });

    } catch (error) {
        console.error("Error in verifyEmail: ", error);
        res.status(500).json({ status: false, message: "Server error" });
    }
};

export const login = async(req,res)=>{
    const {email , password}= req.body;
    try {
        const user =await User.findOne({email});
        if(!user){
            return res.status(400).json({status:false,message:"there isnt any user / credential"})
        }
        const passwordCheck = await bcrypt.compare(password,user.password)
        if(!passwordCheck){
            return res.status(400).json({status:false, message:"Password isnt vaild"})
        }
        generateTokenAndSetCookie(res,user._id);
        user.lastLogin = new Date;
        await user.save();

        res.status(200).json({status:true,
            message:"logged in ",
            user:{
                ...user._doc,
                password:undefined,
            }
        })
    } catch (error) {
        console.log("Error in login ", error);
		res.status(400).json({ success: false, message: error.message });
    }
}
export const logout = async(req,res)=>{
    res.clearCookie("token");
    res.status(200).json({status:true, message:"logged out"})
}
export const forgotpassword = async(req,res)=>{
    const {email}= req.body;
    try {
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({status:false,message:"Email is invalid"})
        }

        //generate reset token

        const resetToken =  CryptoJS.lib.WordArray.random(20).toString(CryptoJS.enc.Hex).toString();
        const resetTokenExpireAt = Date.now() + 60*60*1000;
        user.resetPasswordToken=resetToken;
        user.resetPasswordExpiresAt=resetTokenExpireAt;
        await user.save();
        await sendPasswordResetEmail(user.email,`${process.env.CLIENT_URL}/reset-password/${resetToken}`);
        res.status(200).json({ success: true, message: "Password reset link sent to your email" });
    } catch (error) {
        console.log("Error in forgotPassword ", error);
		res.status(400).json({ success: false, message: error.message });
    }
}

export const resetPassword = async(req,res)=>{
    try {
        const {token} = req.params;
        const {password} = req.body;

        const user = await User.findOne({
            resetPasswordToken:token,
            resetPasswordExpiresAt: {$gt : Date.now()},
        })
        if(!user){
            return res.status(400).json({success:false,message:"Invalid or expired resert"})
        }

        const hashedPassword = await bcrypt.hash(password,10);
        user.password = hashedPassword;
        user.resetPasswordToken= undefined;
        user.resetPasswordExpiresAt= undefined;
        await user.save()
        await sendResetSuccessEmail(user.email);
        res.status(200).json({ success: true, message: "Password reset successful" });
    } catch (error) {
        console.log("Error in resetPassword ", error);
		res.status(400).json({ success: false, message: error.message });
}
}
