import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema(
  {
    rideId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ride",
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    driverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Captain",
      required: true,
    },

    vehicleCondition: {
      type: Number,
      min: 1,
      max: 5,
      required: true,
    },
    driverBehaviour: {
      type: Number,
      min: 1,
      max: 5,
      required: true,
    },
    delayTime: {
      type: Number,
      min: 1,
      max: 5,
      required: true,
    },

    finalRating: {
      type: Number,
      min: 1,
      max: 5,
    },
  },
  { timestamps: true }
);

// Auto-calc final rating using weighted formula
feedbackSchema.pre("validate", function (next) {
  const v = Number(this.vehicleCondition) || 0;
  const b = Number(this.driverBehaviour) || 0;
  const d = Number(this.delayTime) || 0;

  const total = v * 0.3 + b * 0.5 + d * 0.2;
  this.finalRating = Math.round(total * 10) / 10;

  next();
});

export default mongoose.model("Feedback", feedbackSchema);
