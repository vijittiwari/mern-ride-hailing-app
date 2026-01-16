import rideService from '../services/ride.service.js';
import { validationResult } from 'express-validator';
import mapService from '../services/maps.service.js';
import { sendMessageToSocketId} from '../socket.js';
import rideModel from '../models/ride.model.js';

import { awardGreenPoints } from '../services/greenpoints.service.js';

const createRide = async (req, res) => {
   const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { userId, pickup, destination, vehicleType } = req.body;

    try {
        const ride = await rideService.createRide({ user: req.user._id, pickup, destination, vehicleType });
         res.status(201).json({ride});
         const pickupCoordinates = await mapService.getCoordinatesService(pickup);
         console.log("Pickup Coordinates:", pickupCoordinates);

         const captainsInRadius = await mapService.getCaptainInTheRadius(pickupCoordinates.lng , pickupCoordinates.lat, 50);
         ride.otp = ""
          console.log("Captains in Radius:", captainsInRadius); 

           const rideWithUser = await rideModel.findOne({ _id: ride._id }).populate('user');

             captainsInRadius.map(captain => {

            sendMessageToSocketId(captain.socketId, {
                event: 'new-ride',
                data: rideWithUser
            })

        })

           

        
    } catch (err) {

        console.log(err);
        return res.status(500).json({ message: err.message });
    }
};

const getFare = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { pickup, destination } = req.query;

  try {
    const fare = await rideService.getFare(pickup, destination);
    return res.status(200).json(fare);
  } catch (error) {
    return res.status(500).json({ error: "Internal Server Error" });
  }

}

const confirmRide = async (req ,res) =>{
  const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { rideId } = req.body;

    try {
        const ride = await rideService.confirmRide({ rideId, captain: req.captain });

        sendMessageToSocketId(ride.user.socketId, {
            event: 'ride-confirmed',
            data: ride
        })

        return res.status(200).json(ride);
    } catch (err) {

        console.log(err);
        return res.status(500).json({ message: err.message });
    }
}

const startRide = async (req,res) =>{
  const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { rideId, otp } = req.query;

    try {
        const ride = await rideService.startRide({ rideId, otp, captain: req.captain });

        console.log(ride);

        sendMessageToSocketId(ride.user.socketId, {
            event: 'ride-started',
            data: ride
        })

        return res.status(200).json(ride);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
}

const endRide = async (req,res) =>{
  const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { rideId } = req.body;

    try {
        const ride = await rideService.endRide({ rideId, captain: req.captain });
        if (ride.carbonEmission && ride.maxCO2Emission && ride.user) {
            await awardGreenPoints(
                ride.user._id || ride.user, // Pass the user ID (handle populated/unpopulated case)
                ride.carbonEmission,
                ride.maxCO2Emission
            );
        }
        
        sendMessageToSocketId(ride.user.socketId, {
            event: 'ride-ended',
            data: ride
        })



        return res.status(200).json(ride);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    } 
}



export default {
  createRide,
  getFare,
  confirmRide,
  startRide,
  endRide,

  
}