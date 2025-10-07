// backend/routes/video.routes.js
import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import { getVideoToken } from "../controller/video.controller.js";

const router = express.Router();

// GET /api/video/token -> returns video token for logged-in user
router.get("/token", protectRoute, getVideoToken);

export default router;
