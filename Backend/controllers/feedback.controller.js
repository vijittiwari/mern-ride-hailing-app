import Feedback from "../models/feedback.model.js";
import Captain from "../models/captain.model.js";

export const giveFeedback = async (req, res) => {
  try {
    const {
      rideId,
      userId,
      driverId,
      vehicleCondition,
      driverBehaviour,
      delayTime,
    } = req.body;

    // 1️⃣ Save feedback in DB
    const feedback = await Feedback.create({
      rideId,
      userId,
      driverId,
      vehicleCondition,
      driverBehaviour,
      delayTime,
    });

    // 2️⃣ Recalculate driver's final rating
    const allFeedbacks = await Feedback.find({ driverId });

    const totalRating = allFeedbacks.reduce(
      (sum, f) => sum + f.finalRating,
      0
    );

    const newRating = (totalRating / allFeedbacks.length).toFixed(1);

    // 3️⃣ Update captain model
    await Captain.findByIdAndUpdate(driverId, {
      rating: newRating,
      totalRatedRides: allFeedbacks.length,
    });

    return res.json({
      success: true,
      message: "Feedback submitted & driver rating updated",
      feedback,
      updatedDriverRating: newRating,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
