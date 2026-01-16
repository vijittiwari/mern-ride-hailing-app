import express from "express";
import { query } from "express-validator";
import * as authMiddleware from "../middleware/Auth.middleware.js";
import mapController from "../controllers/maps.controller.js";

const router = express.Router();

router.get(
  "/get-coordinates",
  query("address").isString().isLength({ min: 3 }), // This one is fine as-is
  authMiddleware.authUser,
  mapController.getCoordinates
);

router.get(
  '/get-distance-time',
  // ✅ Group multiple validators in an array
  [ 
    query("origin").isString().isLength({ min: 3 }),
    query("destination").isString().isLength({ min: 3 })
  ],
  authMiddleware.authUser,
  mapController.getDistanceTime
);

router.get(
  '/get-suggestions',
  query("input").isString().isLength({ min: 1 }),
  authMiddleware.authUser,
  mapController.getAutoCompleteSuggestions
);



export default router;