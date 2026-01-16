import { validationResult } from "express-validator";
import mapService from "../services/maps.service.js";


async function getCoordinates(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
    }

    const address = req.query.address;

    try {
        // This call is now correct
        const coordinates = await mapService.getCoordinatesService(address);

        if (!coordinates) {
            return res.status(404).json({ success: false, message: "Coordinates not found" });
        }
        res.status(200).json({ success: true, coordinates });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message || "Internal Server Error" });
    }
}


async function getDistanceTime(req, res) {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, errors: errors.array() });
        }

        const origin = req.query.origin;
        const destination = req.query.destination;

        const distanceTime = await mapService.getDistanceTimeService(origin, destination);

        res.status(200).json({ success: true, distanceTime });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}

async function getAutoCompleteSuggestions(req, res) {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, errors: errors.array() });
        }
        const { input } = req.query;
        const suggestions = await mapService.getAutoCompleteSuggestions(input);
        res.status(200).json({ success: true, suggestions });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}

export default { 
    getCoordinates,
    getDistanceTime,
    getAutoCompleteSuggestions
};