import { User } from "../model/user.models.js"
import bcrypt from "bcrypt"

export const signup =async(req,res)=>{
    const {email,name,password} = req.body
    try {
        if(!email||!password||!name){
            return res.status(400).json({status:false, message:"All fields are required"})
        }
        const existingUser = await User.findOne({email})
        if(existingUser){
            res.status(400).json({status:false,message:"User already exist"})
        }
        const hashedPassword = await bcrypt(password,10)

        const verficationCode = math.floor(100000+math.random()*900000).toString() 

        const user = new User({
            name:name,
            password:password,
            email:email,
            verificationToken:verficationCode,
            verificationTokenExpiresAt: Date.now()+24*60*60*1000

        })
        await user.save()

        generateTokenAndSetCookie(res,user._id)
        await sendVerificationMail(user.email,verficationCode)
        
    } catch (error) {
        res.status(400).json("there was error while signing up",error.message)
    }
}
export const login =async(req,res)=>{
    res.send("login")
}
export const logout =async(req,res)=>{
    res.send("logout")
}
export const simply =async(req,res)=>{
    res.send("simply")
}