import React from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import "remixicon/fonts/remixicon.css"; // Ensure icons are available

const ConfirmRidePopUp = (props) => {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();

  const submitHander = async (e) => {
    e.preventDefault();

    // ⚠️ LOGIC REMAINS UNCHANGED ⚠️
    const response = await axios.get(
      `${import.meta.env.VITE_BASE_URL}/rides/start-ride`,
      {
        params: {
          rideId: props.ride._id,
          otp: otp,
        },
        headers: {
          Authorization: `Bearer ${localStorage.getItem("captain_token")}`,
        },
      }
    );

    if (response.status === 200) {
      props.setConfirmRidePopUp(false);
      props.setPopUpRidePanel(false);
      navigate("/captain-riding", { state: { ride: props.ride } });
    }
  };

  // Safety checks and data formatting
  const passengerName = props.ride?.user?.fullname?.firstname || "Passenger";
  const rideDistanceKm = (props.ride?.distance / 1000)?.toFixed(1) || "N/A";
  const fareAmount = props.ride?.fare?.toFixed(2) || "0.00";

  return (
    // ➡️ Main Container: Reduced padding for compactness
    <div className="flex flex-col h-full p-4">
      {/* 1. Close Handle */}
      <div
        className="mx-auto w-10 h-1 bg-gray-300 rounded-full cursor-pointer mb-5 flex-shrink-0"
        onClick={() => {
          props.setConfirmRidePopUp(false); // Only close this panel
        }}
      ></div>

      {/* 2. Title */}
      <h3 className="text-xl font-bold mb-5 text-center text-gray-800 flex-shrink-0">
        Confirm Ride Start
      </h3>

      {/* 3. Passenger Summary (Compact Header) */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center justify-start gap-3">
          <img
            className="h-10 w-10 rounded-full object-cover border-2 border-green-500" // Reduced size, added border
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTbqkj7uqS4RFpZZfPRu50xIJY9gss2dqAOg&s"
            alt="Passenger Profile"
          />
          <h5 className="text-lg font-bold capitalize">{passengerName}</h5>
        </div>
        {/* ➡️ Distance Display */}
        <div className="text-right">
          <h5 className="text-lg font-bold text-gray-900">
            {rideDistanceKm} KM
          </h5>
          <p className="text-xs text-gray-500">Distance</p>
        </div>
      </div>

      {/* 4. Ride Details (Compact List) */}
      <div className="flex flex-col flex-grow overflow-y-auto pr-1">
        <div className="w-full">
          {/* Pickup Address */}
          <div className="flex items-start gap-4 p-2 border-b border-gray-100">
            <i className="ri-record-circle-fill text-sm mt-1 text-green-500 flex-shrink-0"></i>
            <div className="flex flex-col min-w-0">
              <p className="text-xs font-semibold text-gray-500 uppercase">
                Pick-up
              </p>
              <h4 className="text-sm font-medium text-gray-900 truncate">
                {props.ride?.pickup}
              </h4>
            </div>
          </div>

          {/* Destination Address */}
          <div className="flex items-start gap-4 p-2 border-b border-gray-100">
            <i className="ri-map-pin-2-fill text-lg text-red-500 flex-shrink-0"></i>
            <div className="flex flex-col min-w-0">
              <p className="text-xs font-semibold text-gray-500 uppercase">
                Destination
              </p>
              <h4 className="text-sm font-medium text-gray-900 truncate">
                {props.ride?.destination}
              </h4>
            </div>
          </div>

          {/* Fare and Payment */}
          <div className="flex items-center justify-between p-2">
            <div className="flex items-center gap-3">
              <i className="ri-currency-line text-xl text-gray-700"></i>
              <div className="flex flex-col">
                <h3 className="text-lg font-bold text-green-600">
                  ₹{fareAmount}
                </h3>
                <p className="text-xs -mt-1 text-gray-500">Total Fare</p>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <h4 className="text-sm font-medium text-gray-900">Cash</h4>
              <p className="text-xs text-gray-500">Payment</p>
            </div>
          </div>
        </div>

        {/* 5. OTP Input (Security Focus) */}
        <div className="mt-6 w-full flex-shrink-0">
          <form onSubmit={submitHander} className="flex flex-col gap-3">
            <p className="text-sm font-semibold text-gray-700 text-center">
              Ask the customer for the **6-digit OTP** to begin the ride.
            </p>
            <input
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              type="tel"
              // 🛑 FIX: MaxLength set to 6 digits
              maxLength="6"
              className="bg-gray-100 px-6 py-4 font-mono text-xl text-center tracking-widest rounded-xl w-full border-2 border-transparent focus:border-blue-500 transition-colors"
              placeholder="******" // Placeholder updated for 6 digits
            />

            {/* 6. Action Buttons (CONFIRM/CANCEL) */}
            <div className="flex gap-3 mt-4">
              {/* CONFIRM BUTTON */}
              <button
                type="submit"
                // 🛑 FIX: Disabled logic set to require 6 digits
                disabled={otp.length !== 6}
                className={`flex-1 flex justify-center w-full text-white font-bold py-3 rounded-xl transition-opacity ${
                  otp.length === 6
                    ? "bg-green-600 hover:bg-green-700"
                    : "bg-green-300 cursor-not-allowed"
                }`}
              >
                Confirm
              </button>

              {/* CANCEL BUTTON */}
              <button
                type="button"
                onClick={() => {
                  props.setConfirmRidePopUp(false);
                  props.setPopUpRidePanel(false);
                }}
                className="flex-1 w-full bg-red-600 text-white font-bold py-3 rounded-xl hover:bg-red-700 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ConfirmRidePopUp;
