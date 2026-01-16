import React, { useState } from "react";
// Assuming you have 'react-icons' installed
import { FaStar } from "react-icons/fa";

const Feedback = ({ rideId, driverId, userId, submitFeedback }) => {
  const [vehicleCondition, setVehicleCondition] = useState(0);
  const [driverBehaviour, setDriverBehaviour] = useState(0);
  const [delayTime, setDelayTime] = useState(0);

  // 💡 Reusable Star Rating Component (Compact)
  const StarRatingSelector = ({ rating, setRating }) => (
    <div className="flex gap-0.5 mt-1"> 
      {[...Array(5)].map((_, index) => {
        const ratingValue = index + 1;
        return (
          <FaStar
            key={index}
            size={24} // Reduced star size (from 30 to 24)
            className={`
              cursor-pointer 
              transition-colors duration-200
              ${
                ratingValue <= rating
                  ? "text-yellow-400"
                  : "text-gray-300 hover:text-yellow-300"
              }
            `}
            onClick={() => setRating(ratingValue)}
          />
        );
      })}
    </div>
  );

  const handleSubmit = () => {
    if (vehicleCondition === 0 || driverBehaviour === 0 || delayTime === 0) {
      alert("Please provide a rating for all categories before submitting.");
      return;
    }

    submitFeedback({
      rideId,
      driverId,
      userId,
      vehicleCondition,
      driverBehaviour,
      delayTime,
    });
  };

  const isFormValid =
    vehicleCondition > 0 && driverBehaviour > 0 && delayTime > 0;

  return (
    // ⬇️ Reduced padding and max-width for a smaller footprint
    <div className="p-4 max-w-sm mx-auto bg-white rounded-lg shadow-xl border border-gray-100">
      <h2 className="text-xl font-bold mb-4 text-center text-gray-900">
        ⭐ Rate Your Ride & Driver
      </h2>
      
      {/* ⬇️ Reduced spacing between elements */}
      <div className="space-y-4">
        
        {/* 1. Vehicle Condition */}
        <div className="pb-3 border-b">
          <p className="font-semibold text-base text-gray-700 mb-1 flex items-center">
            <span className="mr-1 text-blue-500 text-lg">🚗</span> Vehicle Condition
          </p>
          <StarRatingSelector
            rating={vehicleCondition}
            setRating={setVehicleCondition}
          />
          {/* ⬇️ Smaller descriptive text */}
          <p className="text-xs text-gray-500 mt-1">Cleanliness and maintenance of the car.</p>
        </div>

        {/* 2. Driver Behaviour */}
        <div className="pb-3 border-b">
          <p className="font-semibold text-base text-gray-700 mb-1 flex items-center">
            <span className="mr-1 text-blue-500 text-lg">🧑‍✈️</span> Driver Behaviour
          </p>
          <StarRatingSelector
            rating={driverBehaviour}
            setRating={setDriverBehaviour}
          />
          <p className="text-xs text-gray-500 mt-1">Politeness and professionalism of the driver.</p>
        </div>

        {/* 3. Ride Punctuality */}
        <div>
          <p className="font-semibold text-base text-gray-700 mb-1 flex items-center">
            <span className="mr-1 text-blue-500 text-lg">⏱️</span> Ride Punctuality
          </p>
          <StarRatingSelector rating={delayTime} setRating={setDelayTime} />
          <p className="text-xs text-gray-500 mt-1">How close the arrival/departure was to expectation.</p>
        </div>
      </div>

      <button
        onClick={handleSubmit}
        disabled={!isFormValid}
        // ⬇️ Reduced vertical padding (py-2 instead of py-3)
        className={`
          mt-6 font-bold py-2 px-4 rounded-full w-full 
          transition-all duration-300 ease-in-out
          text-base
          ${
            isFormValid
              ? "bg-green-600 text-white shadow hover:bg-green-700 transform hover:scale-[1.01]"
              : "bg-gray-400 text-gray-700 cursor-not-allowed"
          }
        `}
      >
        Submit Feedback
      </button>
      
      {/* ⬇️ Smaller error message text */}
      {!isFormValid && (
        <p className="text-center text-red-500 text-xs mt-2">
          Please rate all categories to submit.
        </p>
      )}
    </div>
  );
};

export default Feedback;