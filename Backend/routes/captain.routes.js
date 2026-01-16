import express from 'express';
const router = express.Router();
import { body } from 'express-validator';
import {getCaptainProfile, loginCaptain, logoutCaptain, registerCaptain} from '../controllers/captain.controller.js';
import { authCaptain } from '../middleware/Auth.middleware.js';
import * as authMiddleware from '../middleware/Auth.middleware.js';


router.post('/register',[
body('email').isEmail().withMessage('Please enter a valid email address'),
body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
body('fullname.firstname').isLength({ min: 3 }).withMessage('First name must be atleast 3 characters long'),
body('vehicle.color').isLength({ min: 3 }).withMessage('Color must be atleast 3 characters long'),
body('vehicle.capacity').isLength({ min: 1 }).withMessage('capacity must be atleast 1 characters long'),
body('vehicle.plate').isLength({ min: 3 }).withMessage('Plate must be atleast 3 characters long'),
body('vehicle.vehicleType').isIn(['car', 'bike', 'auto']).withMessage('Vehicle type must be either car, bike or auto'),
],
registerCaptain);

router.post('/login',[
body('email').isEmail().withMessage('Please enter a valid email address'),
body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
],loginCaptain
);

router.get('/profile',authMiddleware.authCaptain, getCaptainProfile);

router.get('/logout',authMiddleware.authCaptain, logoutCaptain); // ✅ works with named export




export default router;
