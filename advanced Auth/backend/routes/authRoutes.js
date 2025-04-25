import express from "express"
import { signup,login,logout,forgotpassword,verifyEmail,resetPassword } from "../controllers/auth.contoller.js"
import { verify } from "crypto"
const router = express.Router()

router.post("/signup",signup)

router.post("/login",login)

router.post("/logout",logout)

router.post("/forgotpassword",forgotpassword)

router.post("/verify-email",verifyEmail);

router.post("/reset-password/:token",resetPassword);

router.get("/check-auth",verifyToken,checkAuth)



export default router