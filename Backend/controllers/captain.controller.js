import { validationResult } from "express-validator";
import captainmodel from "../models/captain.model.js";
import captainService from "../services/captain.service.js";
import BlacklistTokenModel from "../models/blacklistToken.model.js";

export const registerCaptain = async (req, res) => {
    const error = validationResult(req);
    if(!error.isEmpty()){
        return res.status(400).json({error: error.array()});
    }
    const{fullname, email, password, vehicle} = req.body;
       const isCaptainAlreadyExist = await captainmodel.findOne({email});

       if(isCaptainAlreadyExist){
        return res.status(400).json({error: 'Captain already exist'});
       }

    const hashedPassword = await captainmodel.hashPassword(password);

    const captain = await captainService.createCaptain({
        firstname: fullname.firstname,
        lastname: fullname.lastname,
        email,
        password: hashedPassword,
        vehicleType: vehicle.vehicleType,
        color: vehicle.color,
        plate: vehicle.plate,
        capacity: vehicle.capacity,
        
    })

    const token = captain.generateAuthToken();

    res.status(201).json({token , captain});
}

export const loginCaptain = async (req, res) => {
    const error = validationResult(req);
    if(!error.isEmpty()){
        return res.status(400).json({error: error.array()});
    }
    const{email,password} = req.body;

    const captain = await captainmodel.findOne({email}).select('+password');;
    if(!captain){
        return res.status(400).json({error: 'Invalid email or password'});


    }

    const isPasswordMatched = await captain.comparePassword(password);
    if(!isPasswordMatched){
        return res.status(400).json({error: 'Invalid email or password'});
    }
    const token = captain.generateAuthToken();
    res.cookie('token',token);
    res.status(200).json({token,captain});
}


export const getCaptainProfile = async (req, res ) =>{
    res.status(200).json({captain:req.captain});
}

export const logoutCaptain = async (req,res , next ) =>{
    const token = req.cookies.token || req.headers.authorization?.split(' ')[1];
    await BlacklistTokenModel.create({token});

    res.clearCookie('token');
    res.status(200).json({message: 'Logout successfully'});
}