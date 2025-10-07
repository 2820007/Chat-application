
import { upsertStreamUser } from "../lib/stream.js"
import User from "../model/User.js"

import  jwt from "jsonwebtoken"
export async function signUp(req,res){

    const {email,password,fullName}=req.body

    try{

        if(!email || !password ||!fullName){
            return res.status(400).json({
                message:"All fields are required"
            })
        }

        if(password.length<6){
          return  res.status(400).json({
                message:"Password  must be at least 6 character"
            })
        }

        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
         
        if(!emailRegex.test(email)){
          return   res.status(400).json({
                message:"Invalid email format"
            })

        }

        const existingUser=await User.findOne({email})

        if(existingUser){
           return res.status(400).json({
                message:"User already exist with this email , please register with different one!"
            })
        }


        const idx=Math.floor(Math.random()*100)+1
        const randomAvatar=`https://avatar.iran.liara.run/public/${idx}.png`

        const newUser=await User.create({
            email,
            fullName,
            password,
            profilePic:randomAvatar
        })

       
       
        try {
            
            await upsertStreamUser({
                id:newUser._id.toString(),
                name:newUser.fullName,
                image:newUser.profilePic || ""
            })
            console.log(`stream user is created ${newUser.fullName}`)
        } catch (error) {
            console.log("error creating while stream user",error)
            
        }

        const token= jwt.sign({userId:newUser._id},process.env.JWT_SECRET_KEY,{
            expiresIn:"7d"

        })

        res.cookie("jwt",token,{
            maxAge: 7*24*60*60*1000,
            httpOnly:true,
            sameSite:"strict",
            secure:process.env.NODE_ENV ==="production"
        })


        res.status(200).json({
            success:true,
            user:newUser,
            message:"Register successful...."

        })


    } catch(exception){
        console.log("Error in sign up controller",exception)
        res.status(500).json({
            message:"Internal server Error!!"
        })
    }
  
}





export async function login(req,res){

    try{
        const {email,password}=req.body
        if(!email || !password)
        {
            res.status(400).json({message:"all fields are required"})

        }


        const user=await User.findOne({email})

        if(!user) {
            return res.status(401).json({message:"Invalid email or password"})
        }

        const isPasswordCorrect=await user.matchPassword(password)
        if(!isPasswordCorrect){
            return res.status(401).json({message:"Invalid password ,Please check the password again!"})
        }

          const token= jwt.sign({userId:user._id},process.env.JWT_SECRET_KEY,{
            expiresIn:"7d"

        })

        res.cookie("jwt",token,{
            maxAge: 7*24*60*60*1000,
            httpOnly:true,
            sameSite:"strict",
            secure:process.env.NODE_ENV ==="production"
        })


        res.status(200).json({
            success:true,
            user:user,
            message:"Login successful..."
        })


    }



    catch(error){
        console.log("error while login",error)

        res.status(500).json({
            message:"internal server error..."
        })
    }

    
}


export function logOut(req,res){
    res.clearCookie("jwt")

    res.status(200).json({
        success:true,
        message:"Logout successful.."
    })
}


export async  function onboard(req,res){
    try {
        const userId=req.user._id
        const {fullName,bio,nativeLanguage,learningLanguage,location}=req.body;
        if(!fullName || !bio || !nativeLanguage || !learningLanguage || !location){
             return res.status(400).json({
                message:"All fields are required..",
                missingField:[
                    !fullName && "fullName",
                    !bio && "bio",
                    !nativeLanguage && "nativeLanguage",
                    !learningLanguage && "learningLanguage",
                    !location && "location",
                ].filter(Boolean)
            })
        }

       const updatedUser= await  User.findByIdAndUpdate(userId,{
        ...req.body,
        isOnboarded:true,

        },{new:true})



        if(!updatedUser){
             return res.status(404).json({
                message:"User not found"
            })
        }

       try {
         await upsertStreamUser(
            {
                id:updatedUser._id.toString(),
                name:updatedUser.fullName,
                image:updatedUser.profilePic || ""

           }

        )
        console.log(`Stream user update after onboarding for ${updatedUser.fullName}`)
        
       } catch (error) {
        console.log("error while updating stream user",error)
        
        
       }
        
        res.status(200).json({
               success:true,
               user:updatedUser,
              message:"User updated successfully"
            })
    } catch (error) {
        console.log("error while updating",error)
         res.status(500).json({
                message:"Internal server error"
            })
        
    }

}