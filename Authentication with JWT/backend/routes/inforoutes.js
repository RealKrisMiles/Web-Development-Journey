const express = require('express')
const router = express.Router()
const User = require('../models/User')
const bcrypt = require("bcryptjs")
const jwt = require('jsonwebtoken')

//Registration
const secretKey ="ssuiefyuhsgbFHVBseibf742384723" 

router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ status: false, message: "All files are required" })
        }
        const existingUser = await User.findOne({ email })

        if (existingUser) return res.status(400).json({ status: false, message: "email already registered" })

            const harshPassword = await bcrypt.hash(password,10)

        const newUser = new User({ name:name, email:email, password:harshPassword })
        await newUser.save()

        return res.status(201).json({ status: true, message: "Register Successful" })
    } catch (error) {
        res.status(400).json({status:false,message:"something went wrong",error: error.message})
    }
})

//Login
router.post("/login",async(req,res)=>{
    try {
        const {email,password} = req.body;
        if(!email||!password) return  res.status(400).json({status:false,message:"something has gone wrong"})
        
        const user = await User.findOne({email});
        if(!user||!(await bcrypt.compare(password,user.password))) return res.status(400).json({status:false, message:"Invalid credential"})

        const token = jwt.sign({id:user._id,email:user.email},secretKey, {expiresIn:'1hr'})
            
        return res.status(201).json({ status: true, message: "Logined Successful",token:token})
    } catch (error) {
        return res.status(400).json({status:true,message:"soemthing has went wrong",error:error.message})
    }
})
//profiles
router.get("/profile", async (req, res) => {
    try {
        const token = req.headers?.authorization?.split(' ')[1];
        if (!token) {
            return res.status(400).json({ status: false, message: "No token found / Access denied" });
        }

        jwt.verify(token, secretKey, async (err, decoded) => {
            if (err) {
                return res.status(401).json({ status: false, message: "Invalid token / Access denied" });
            }

            const user = await User.findById(decoded?.id);
            if (!user) {
                return res.status(404).json({ status: false, message: "User not found" });
            }
            const userData = {
                id:user?.id,
                name:user?.name,
                email:user?.email,
                password:user?.password
            }

            return res.status(200).json({ status: true, message: "Profile data retrieved", data: userData });
        });
    } catch (error) {
        return res.status(400).json({ status: false, message: "Something went wrong", error: error.message });
    }
});

module.exports = router;