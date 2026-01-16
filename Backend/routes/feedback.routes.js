
import { giveFeedback } from "../controllers/feedback.controller.js";
import express from "express";
import { body } from "express-validator";
import * as userController from '../controllers/user.controller.js'; // 
import { authUser } from "../middleware/Auth.middleware.js"; //
import * as authMiddleware from '../middleware/Auth.middleware.js';


const router = express.Router();

router.post("/give", giveFeedback);

export default router;
