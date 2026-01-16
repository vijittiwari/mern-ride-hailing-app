import usermodel from "../models/user.model.js";
import captainmodel from "../models/captain.model.js";
import jwt from "jsonwebtoken";
import blacklistTokenModel from "../models/blacklistToken.model.js";

export const authUser = async (req, res, next) => {
  const token = req.cookies.token || req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: "Unauthorized" });

  const isBlackListed = await blacklistTokenModel.findOne({ token });
  if (isBlackListed) return res.status(401).json({ error: "Unauthorized" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await usermodel.findById(decoded._id);
    if (!user) return res.status(401).json({ error: "User not found" });

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ error: "Unauthorized" });
  }
};

export const authCaptain = async (req, res, next) => {
  const token = req.cookies.token || req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: "Unauthorized" });

  const isBlackListed = await blacklistTokenModel.findOne({ token });
  if (isBlackListed) return res.status(401).json({ error: "Unauthorized" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const captain = await captainmodel.findById(decoded._id);
    if (!captain) return res.status(401).json({ error: "Captain not found" });

    req.captain = captain;
    next();
  } catch (error) {
    return res.status(401).json({ error: "Unauthorized" });
  }
};
