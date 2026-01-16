import mongoose from "mongoose";

const rideSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    captain: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'captain',
    },
    pickup: {
        type: String,
        required: true,
        minlength: [3, 'Pickup location must be at least 3 characters long']
    },
    destination: {
        type: String,
        required: true,
        minlength: [3, 'Destination must be at least 3 characters long']
    },
    fare: {
        type: Number,

        min: [0, 'Fare must be a positive number']
    },
    status: {
        type: String,
        enum: ['requested', 'accepted', 'in_progress', 'completed', 'cancelled'],
        default: 'requested'
    },
    duration: {
        type: Number, // duration in minutes

    },
    distance: {
        type: Number, // distance in kilometers

    },
    paymentId: {
        type: String,

    },
   
    orderId: {
        type: String,

    },
    signature: {
        type: String,

    },
    otp: {
        type: String,
        select: false
    },
    carbonEmission: {
        type: Number,
        default: 0
    },
    maxCO2Emission: {
        type: Number,
        default: 0
    },
    fuelConsumption: {
        type: Number,
        default: 0
    }

})

export default mongoose.model('ride', rideSchema);