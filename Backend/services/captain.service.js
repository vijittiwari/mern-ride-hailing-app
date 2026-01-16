import captainmodel from "../models/captain.model.js";

const createCaptain = async ({firstname, lastname, email, password, vehicleType, color, plate, capacity}) =>{
    if(!firstname || !email || !password || !vehicleType || !color || !plate || !capacity) {
        throw new Error("All fields are required");
    }
    const captain = await captainmodel.create({
        fullname:{
            firstname,
            lastname
        },
        email,
        password,
        vehicle:{
            vehicleType,
            color,
            plate,
            capacity
        }
    });
    return captain;
}

export default {createCaptain};