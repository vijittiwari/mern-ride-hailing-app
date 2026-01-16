import express from "express";
import { body } from "express-validator";
import * as userController from '../controllers/user.controller.js'; // 
import { authUser } from "../middleware/Auth.middleware.js"; //
import * as authMiddleware from '../middleware/Auth.middleware.js';


const router = express.Router();

router.post('/register', [
    body('email').isEmail().withMessage('Invalid Email'),
    body('fullname.firstname').isLength({ min: 3 }).withMessage('First name should be min 3 characters'),
    body('password').isLength({ min: 6 }).withMessage('Password should be at least 6 characters')
], userController.registerUser); // ✅ works with named export

router.post('/login', [
    body('email').isEmail().withMessage('Invalid Email'),
    body('password').isLength({ min: 6 }).withMessage('Password should be at least 6 characters')
],
    userController.loginUser
);
router.get('/profile', authMiddleware.authUser, userController.getUserProfile);

router.get('/logout', authMiddleware.authUser, userController.logoutUser); // ✅ works with named export

export default router;
