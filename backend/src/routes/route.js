import express from "express";
import { login, logOut, onboard, signUp } from "../controller/auth.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";
const router=express.Router()

router.post("/register",signUp)
router.post("/login",login)
router.post("/logout",logOut)


router.post("/onboarding",protectRoute,onboard)
router.get("/me",protectRoute, (req,res)=>{
    res.status(200).json({
        success:true,
        user:req.user,
        message:"user profile"
    })
})


export default router