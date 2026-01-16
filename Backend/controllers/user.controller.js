import { validationResult } from "express-validator";
import usermodel from "../models/user.model.js";
import * as  userService from "../services/user.service.js";
import BlacklistToken from "../models/blacklistToken.model.js";



export const registerUser = async (req, res, next) => {
  const error = validationResult(req);
  if (!error.isEmpty()) {
    return res.status(400).json({ errors: error.array() });
  }

  try {
    const { email, password, fullname: { firstname, lastname } = {} } = req.body;
    const isUserAlreadyExist = await usermodel.findOne({ email });

    if (isUserAlreadyExist) {
      return res.status(400).json({ error: 'User already exist' });
    }

    const hashedPassword = await usermodel.hashPassword(password);

    const user = await userService.createUser({
      firstname,
      lastname,
      email,
      password: hashedPassword,
    });

    const token = user.generateAuthToken();
    res.status(201).json({ token, user });

  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
};


export const loginUser = async (req, res, next) => {
  const error = validationResult(req);
  if (!error.isEmpty()) {
    return res.status(400).json({ error: error.array() });
  }

  const { email, password } = req.body;

  const user = await usermodel.findOne({ email }).select("+password");

  if (!user) {
    return res.status(401).json({ error: "invalid email" });

  }
  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    return res.status(401).json({ error: "invalid password" });

  }

  const token = user.generateAuthToken();

  res.cookie('token', token);

  res.status(200).json({
    token,
    user: {
      _id: user._id,
      email: user.email,
      fullname: user.fullname,
    },
  });



}

export const getUserProfile = async (req, res, next) => {
  res.status(200).json(req.user);
}

export const logoutUser = async (req, res, next) => {
  res.clearCookie('token');
  const token = req.cookies.token || req.headers.authorization.split(' ')[1];
  await BlacklistToken.create({ token });

  res.status(200).json({ message: 'Logged out successfully' });

}
