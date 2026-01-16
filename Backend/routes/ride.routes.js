import express from 'express';
const router = express.Router();
import { body ,query } from 'express-validator';
import rideController from '../controllers/ride.controller.js'; // This variable *is* the createRide function
import * as authMiddleware from '../middleware/Auth.middleware.js';

router.post('/create',
    authMiddleware.authUser,
    body('pickup').isString().isLength({ min: 3 }).withMessage('Pickup location is required'),
    body('destination').isString().isLength({ min: 3 }).withMessage('Dropoff location is required'),
    body('vehicleType').isIn(['car', 'auto', 'motorbike']).withMessage('Invalid vehicle type'),
    
    // **FIX:** Change this from 'rideController.createRide'
    rideController.createRide 
)

router.get('/get-fare',
    authMiddleware.authUser,
    query('pickup').isString().isLength({ min: 3 }).withMessage('Pickup location is required'),
    query('destination').isString().isLength({ min: 3 }).withMessage('Dropoff location is required'),
    rideController.getFare
)

router.post('/confirm',
    authMiddleware.authCaptain,
    body('rideId').isMongoId().withMessage('Invalid ride id'),
    rideController.confirmRide
)

router.get('/start-ride',
    authMiddleware.authCaptain,
    query('rideId').isMongoId().withMessage('Invalid ride id'),
    query('otp').isString().isLength({ min: 6, max: 6 }).withMessage('Invalid OTP'),
    rideController.startRide
)

router.post('/end-ride',
    authMiddleware.authCaptain,
    body('rideId').isMongoId().withMessage('Invalid ride id'),
    rideController.endRide
)

export default router;

