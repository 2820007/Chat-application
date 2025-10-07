import express from "express"
import { protectRoute } from "../middleware/auth.middleware.js"
import { acceptFriendRequest, getFriendRequest, getMyFriends, getOutGoingFriendReq, getRecommendedUsers, sendFriendRequest } from "../controller/user.controller.js"

const router=express.Router()
router.use(protectRoute)

router.get("/",getRecommendedUsers)
router.get("/friends",getMyFriends)


router.post("/friends-request/:id",sendFriendRequest)
router.put("/friends-request/:id/accept",acceptFriendRequest)
router.get("/friends-request",getFriendRequest)
router.get("/outgoing-friend-request",getOutGoingFriendReq)



export default router
