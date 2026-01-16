import React, { useState, useEffect, useContext } from "react"; // 💡 Import useState
import { Link, useLocation } from "react-router-dom";
import { SocketContext } from "../context/SocketContext";
import { useNavigate } from "react-router-dom";
import LiveTracking from "../components/LiveTracking";
import axios from "axios";
import "remixicon/fonts/remixicon.css";
import Feedback from "../components/Feedback"; // 💡 Your Feedback component
import { UserDataContext } from "../context/UserContext";

const Riding = () => {
  const location = useLocation();
  const { ride } = location.state || {};
  const { socket } = useContext(SocketContext);
  
const { user } = useContext(UserDataContext);

  const navigate = useNavigate();

  // 🆕 State to control the visibility of the Feedback form
  const [showFeedback, setShowFeedback] = useState(false);

  // ⚠️ LOGIC REMAINS UNCHANGED ⚠️
  socket.on("ride-ended", () => {
    navigate("/home");
  });

  // Safety check and data formatting
  const driverFirstName = ride?.captain?.fullname?.firstname || "Driver";
  const licensePlate = ride?.captain?.vehicle?.plate || "0000";
  const vehicleModel = ride?.captain?.vehicle?.model || "Vehicle";
  const finalFare = ride?.fare?.toFixed(2) || "0.00";

  // 💡 Function to toggle the feedback form visibility
  const handleFeedbackClick = () => {
    setShowFeedback(true);
  };

  // 💡 Function to handle the actual feedback submission
  const submitFeedback = async (feedbackData) => {
  try {
    const res = await axios.post("http://localhost:4000/feedback/give", feedbackData);

    alert("Feedback Saved Successfully!");

    setShowFeedback(false);
  } catch (error) {
    console.error(error);
    alert("Failed to submit feedback");
  }
};

  // Extracting user and driver IDs (assuming you have access to a userId)
const userId = user?._id;
const driverId = ride?.captain?._id;
const rideId = ride?._id;

  return (
    <div className="h-screen relative flex flex-col">
      {/* 1. Header and Map Area */}
      <div className="relative flex-shrink-0 h-1/2 w-full">
        {/* Cleaned up Navigation/Home Button */}
        <Link
          to="/home"
          className="fixed right-4 top-4 h-10 w-10 bg-white flex items-center justify-center rounded-full shadow-lg z-10 hover:shadow-xl transition-shadow"
        >
          <i className="text-xl font-medium ri-home-5-line text-gray-700"></i>
        </Link>

        {/* Live Map Tracking */}
        <div className="h-full w-full">
          <LiveTracking role="captain" showSOS={true} />
        </div>
      </div>

      {/* 2. Details and Payment Panel (Cleaned up) */}
      <div className="flex-grow w-full p-4 flex flex-col justify-between">
        {/* A. Driver & Vehicle Information Card (NO IMAGE) */}
        <div className="bg-white p-4 border border-gray-200 rounded-xl shadow-md flex justify-between items-center flex-shrink-0 mb-4">
          <div className="flex items-center gap-4">
            {/* 🛑 FIX: Replaced Image with Icon Placeholder */}
            <div className="h-12 w-12 flex items-center justify-center bg-gray-100 rounded-full flex-shrink-0">
              <i className="ri-user-fill text-xl text-gray-600"></i>
            </div>
            <div className="flex flex-col">
              {/* Driver Name (Compact) */}
              <h2 className="text-base font-bold capitalize text-gray-900">
                {driverFirstName}
              </h2>
              {/* Vehicle Model */}
              <p className="text-sm text-gray-600">{vehicleModel}</p>
            </div>
          </div>

          {/* Plate Number (Prominent) */}
          <div className="text-right">
            <h4 className="text-xl font-extrabold text-gray-900">
              {licensePlate}
            </h4>
            <p className="text-xs text-gray-500">Plate No.</p>
          </div>
        </div>

        {/* B. Ride Details and Fare Summary */}
        <div className="flex flex-col flex-grow">
          {/* Destination Address */}
          <div className="flex items-center gap-4 p-3 border-b border-gray-100 flex-shrink-0">
            <i className="ri-map-pin-2-fill text-xl text-red-600"></i>
            <div className="flex flex-col min-w-0">
              <p className="text-xs font-semibold text-gray-500 uppercase">
                Destination
              </p>
              <h3 className="text-sm font-medium text-gray-900 truncate">
                {ride?.destination || "Address Not Available"}
              </h3>
            </div>
          </div>

          {/* Final Fare and Payment Method */}
          <div className="flex items-center justify-between p-3 flex-shrink-0">
            <i className="ri-currency-line text-xl text-gray-700"></i>
            <div className="flex flex-col flex-grow ml-4">
              <p className="text-xs font-semibold text-gray-500 uppercase">
                Final Fare
              </p>
              <h3 className="text-xl font-bold text-gray-900">₹{finalFare}</h3>
            </div>

            <div className="flex flex-col items-end">
              <p className="text-xs font-semibold text-gray-500 uppercase">
                Payment
              </p>
              <h4 className="text-base font-medium text-gray-900">Cash</h4>
            </div>
          </div>
        </div>

        {/* C. Action Buttons: Payment and Feedback */}
        <div className="flex gap-2 mt-4 flex-shrink-0">
          {/* Make a Payment Button (Existing) */}
          <button className="flex-1 bg-green-600 text-white font-bold py-3 rounded-xl shadow-lg hover:bg-green-700 transition-colors">
            Make a Payment
          </button>

          {/* 🆕 Feedback Button (Now calls setShowFeedback(true)) */}
          <button
            onClick={handleFeedbackClick}
            className="w-1/4 bg-blue-500 text-white font-bold py-3 rounded-xl shadow-lg hover:bg-blue-600 transition-colors flex items-center justify-center"
            aria-label="Give Feedback"
          >
            <i className="ri-chat-1-line text-xl"></i> {/* Feedback Icon */}
          </button>
        </div>
      </div>

      {/* 🚀 Feedback Modal / Overlay (Conditional Rendering) */}
      {showFeedback && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-md shadow-2xl relative">
            {/* Close Button */}
            <button
              onClick={() => setShowFeedback(false)}
              className="absolute top-3 right-3 text-gray-600 hover:text-gray-900 text-2xl"
              aria-label="Close Feedback Form"
            >
              <i className="ri-close-line"></i>
            </button>

            <Feedback
              rideId={rideId}
              driverId={driverId}
              userId={userId}
              submitFeedback={submitFeedback} 
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Riding;
