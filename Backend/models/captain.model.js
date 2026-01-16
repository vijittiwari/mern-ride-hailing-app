import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const captainSchema = new mongoose.Schema({
    fullname: {
        firstname: {
            type: String,
            required: true,
            minlength: [3, 'First name is atleast 3 character long'],
        },
        lastname: {
            type: String,

            minlength: [3, 'Last name is atleast 3 character long'],
        }
    },
    email: {
        type: String,
        required: true,
        unique: true,
        minlength: [5, 'atleast more then 5 chacter']
    },
    password: {
        type: String,
        required: true,
        select: false,
    },
    socketId: {
        type: String,
    },
    status: {
        type: String,
        enum: ['active', 'inactive'],
        default: 'inactive'
    },
    vehicle: {
        color: {
            type: String,
            required: true,
            minlength: [3, 'atleast more then 3 chacter']
        },
        plate: {
            type: String,
            required: true,
            minlength: [3, 'atleast more then 3 chacter']
        },
        capacity: {
            type: Number,
            required: true,
            min: [1, 'atleast more then 1']
        },
        vehicleType: {
            type: String,
            required: true,
            enum: ['car', 'bike', 'auto']
        },
    },
    // ✅ CORRECT GEOJSON POINT STRUCTURE
    location: {
        type: {
            type: String,
            enum: ['Point'],
            default: 'Point',
            required: true,
        },
        coordinates: {
            type: [Number], // This MUST be an array of [longitude, latitude]
            required: true,
        }
    },
    rating: {
      type: Number,
      default: 5.0, // शुरुआती रेटिंग 5.0
      min: 0,
      max: 5,
    },
    totalRatedRides: {
      type: Number,
      default: 0, // शुरुआती राइड काउंट 0
      min: 0,
    },
}
)

captainSchema.index({ location: '2dsphere' });

captainSchema.methods.generateAuthToken = function () {
    const token = jwt.sign({ _id: this._id }, process.env.JWT_SECRET, { expiresIn: '24h' });
    return token;
}

captainSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password);
}

captainSchema.statics.hashPassword = async function (password) {
    return await bcrypt.hash(password, 10)
}
const captainmodel = mongoose.model('captain', captainSchema);
export default captainmodel;