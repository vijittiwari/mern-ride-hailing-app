import rideModel from '../models/ride.model.js';
import mapService from './maps.service.js';
import { calculateCarbonEmission } from './carbon.service.js';
import { calculateFuelConsumption } from "../services/fuel.service.js";
import { getBestVehicle } from "./aiSuggestion.service.js";



async function getFare(pickup, destination) {
    if (!pickup || !destination) {
        throw new Error("Pickup and destination are required to calculate fare");
    }
    const distanceTime = await mapService.getDistanceTimeService(pickup, destination);

    const distanceValueInKm = distanceTime.distance.value / 1000;

    // Calculate emissions for all vehicle types
    const carbonEmissions = {
        car: calculateCarbonEmission(distanceValueInKm, "car"),
        motorbike: calculateCarbonEmission(distanceValueInKm, "motorbike"), // Note: using 'motorbike'
        auto: calculateCarbonEmission(distanceValueInKm, "auto"),
    };
     const maxCO2Emission = Math.max(
        carbonEmissions.car, 
        carbonEmissions.motorbike, 
        carbonEmissions.auto
    );
    // Check if map service returned valid data
    if (!distanceTime || !distanceTime.distance || !distanceTime.duration) {
        throw new Error("Could not get distance or time from map service");
    }

    const baseFare = {
        auto: 30,
        car: 50,
        motorbike: 20
    };
    const perKmRate = {
        auto: 10,
        car: 15,
        motorbike: 8
    };
    const perMinuteRate = {
        auto: 2,
        car: 3,
        motorbike: 1
    };

    // Calculate fares for all vehicle types
    const allFares = {
        auto: baseFare.auto + (distanceTime.distance.value / 1000) * perKmRate.auto + (distanceTime.duration.value / 60) * perMinuteRate.auto,
        car: baseFare.car + (distanceTime.distance.value / 1000) * perKmRate.car + (distanceTime.duration.value / 60) * perMinuteRate.car,
        motorbike: baseFare.motorbike + (distanceTime.distance.value / 1000) * perKmRate.motorbike + (distanceTime.duration.value / 60) * perMinuteRate.motorbike
    };
    const bestVehicle = getBestVehicle(
        distanceValueInKm,
        allFares,
        carbonEmissions
    );


    // **FIX:** Return an object containing both the fares and the duration
    return {
        allFares: allFares,
        duration: distanceTime.duration, // This is an object like { text: '15 mins', value: 900 }
        distance: distanceTime.distance, // This is an object like { text: '10 km', value: 10000 }
        carbonEmissions: carbonEmissions,
        maxCO2Emission: maxCO2Emission,
        bestVehicleSuggestion: bestVehicle
    };
}

function getOtp(num) {
    // Generates a numeric OTP of given length
    const otp = Array.from({ length: num }, () =>
        Math.floor(Math.random() * 10)
    ).join("");
    return otp;
}


const createRide = async ({
    user, pickup, destination, vehicleType
}) => {
    if (!user || !pickup || !destination || !vehicleType) {
        throw new Error("All fields are required to create a ride");
    }

    // **FIX:** Get the full calculation data from getFare
    const fareData = await getFare(pickup, destination);

    // Ensure the vehicle type is valid before trying to access it
    if (!fareData.allFares[vehicleType]) {
        throw new Error("Invalid vehicle type specified");
    }
     const actualCO2 = fareData.carbonEmissions[vehicleType];
    const maxCO2 = fareData.maxCO2Emission;

    const fuelConsumption = calculateFuelConsumption(
        fareData.distance.value / 1000, // distance in km
        vehicleType
    );

    const ride = new rideModel({
        user,
        pickup,
        destination,
        otp: getOtp(6),
        // **FIX:** Get the specific fare from the 'allFares' object
        fare: fareData.allFares[vehicleType],
        // **FIX:** Get the duration value (in seconds)
        duration: fareData.duration.value,
        // You might also want to store distance:
        distance: fareData.distance.value, // Stores distance in meters

         carbonEmission: actualCO2,
        maxCO2Emission: maxCO2,

        fuelConsumption: fuelConsumption,

        paymentId: "payment_placeholder", // Placeholder, integrate with payment gateway
        orderId: "order_placeholder",     // Placeholder, integrate with order management
        signature: "signature_placeholder" // Placeholder, implement signature logic
    });

    // **FIX:** Save the ride to the database
    const savedRide = await ride.save();

    // **FIX:** Return the created ride
    return savedRide;
};

const confirmRide = async ({
    rideId, captain
}) => {
    if (!rideId) {
        throw new Error('Ride id is required');
    }

    await rideModel.findOneAndUpdate({
        _id: rideId
    }, {
        status: 'accepted',
        captain: captain._id
    })

    const ride = await rideModel.findOne({
        _id: rideId
    }).populate('user').populate('captain').select('+otp');

    if (!ride) {
        throw new Error('Ride not found');
    }

    return ride;
}
const startRide = async ({
    rideId, otp, captain
}) => {
    if (!rideId || !otp) {
        throw new Error('Ride id and OTP are required');
    }

    const ride = await rideModel.findOne({
        _id: rideId
    }).populate('user').populate('captain').select('+otp');

    if (!ride) {
        throw new Error('Ride not found');
    }

    if (ride.status !== 'accepted') {
        throw new Error('Ride not accepted');
    }

    if (ride.otp !== otp) {
        throw new Error('Invalid OTP');
    }

    await rideModel.findOneAndUpdate({
        _id: rideId
    }, {
        status: 'ongoing'
    })

    return ride;
}

const endRide = async ({ rideId, captain }) => {
    if (!rideId) {
        throw new Error('Ride id is required');
    }

    const ride = await rideModel.findOne({
        _id: rideId,
        captain: captain._id
    }).populate('user').populate('captain').select('+otp');

    if (!ride) {
        throw new Error('Ride not found');
    }

    if (ride.status !== 'ongoing') {
        throw new Error('Ride not ongoing');
    }

    await rideModel.findOneAndUpdate({
        _id: rideId
    }, {
        status: 'completed'
    })

    return ride;
}


export default {
    createRide,
    getFare,
    confirmRide,
    startRide,
    endRide

}