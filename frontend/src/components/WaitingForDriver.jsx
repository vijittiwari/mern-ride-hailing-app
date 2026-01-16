import React from "react";
import "remixicon/fonts/remixicon.css";

const WaitingForDriver = (props) => {
  // Safety checks and data extraction
  const driverFirstName = props.ride?.captain?.fullname?.firstname || "Driver";
  const vehicleModel = props.ride?.captain?.vehicle?.model || "Vehicle";
  const licensePlate = props.ride?.captain?.vehicle?.plate || "0000";
  const rideOtp = props.ride?.otp || "— —";
  const finalFare = props.ride?.fare?.toFixed(2) || "0.00";

  // Helper function to get the vehicle name for the subtitle
  const getVehicleName = (model) => {
    // You can keep a simple lookup here if needed, or just return the model string
    const key = String(model).toLowerCase();
    if (key.includes("alto")) return "Maruti Suzuki Alto";
    if (key.includes("car")) return "Compact Sedan";
    if (key.includes("auto")) return "Auto Rickshaw";
    return model;
  };

  // ⚠️ Removed getVehicleImage helper function ⚠️

  return (
    <div className="flex flex-col h-full p-4">
      {/* 1. Close Handle (Remains Unchanged) */}
      <h5
        className="mx-auto w-10 h-1 bg-gray-300 rounded-full cursor-pointer mb-5 flex-shrink-0"
        onClick={() => {
          props.setWaitingForDriver(false);
        }}
      ></h5>

    

      {/* 3. Driver & Vehicle Information Card (Black Theme) */}
      <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl shadow-md mb-4 flex-shrink-0">
        {/* 🚗 Vehicle Image & Driver Info (Left) */}
        <div className="flex items-center gap-4">
          {/* ⚠️ VEHICLE IMAGE SPACE: Now uses a generic icon placeholder */}
          <div className="h-12 w-12 flex items-center justify-center bg-gray-200 rounded-md flex-shrink-0">
            <i className="ri-steering-2-fill text-2xl text-black"></i>
          </div>

          <div className="flex flex-col">
            {/* 🛑 FIX: Increased Name size */}
            <h2 className="text-lg font-bold capitalize text-gray-900">
              {driverFirstName}
            </h2>
            <p className="text-sm text-gray-600">
              {getVehicleName(vehicleModel)}
            </p>
          </div>
        </div>

        {/* 🔑 Plate Number (Right) */}
        <div className="text-right">
          {/* 🛑 FIX: Increased Plate Number size */}
          <h4 className="text-xl font-extrabold text-gray-900">
            {licensePlate}
          </h4>
          <p className="text-xs text-gray-500">Plate No.</p>
        </div>
      </div>

      {/* 4. OTP Section (CONFIRMATION OTP - Black/High Contrast) */}
      <div className="flex flex-col items-center justify-center p-4 bg-gray-100 border-b-4 border-black rounded-xl shadow-inner mb-4 flex-shrink-0">
        <p className="text-xs font-semibold text-gray-800 uppercase mb-1">
          Confirmation OTP
        </p>
        {/* 🛑 FIX: OTP text is now black */}
        <h1 className="text-3xl font-extrabold tracking-wider text-black">
          {" "}
          {rideOtp}{" "}
        </h1>
      </div>

      {/* 5. Ride Details (Addresses and Fare - Remains unchanged) */}
      <div className="flex flex-col flex-grow overflow-y-auto pr-1">
        {/* Addresses */}
        <div className="w-full bg-white rounded-xl border border-gray-200 mb-3 p-3">
          {/* Pickup Address */}
          <div className="flex items-start gap-4 p-1 border-b border-gray-100">
            <i className="ri-record-circle-fill text-sm mt-1 text-green-600 flex-shrink-0"></i>
            <div className="flex flex-col min-w-0">
              <p className="text-xs font-semibold text-gray-500 uppercase">
                Pick-up
              </p>
              <h4 className="text-sm font-medium text-gray-900 truncate">
                {props.ride?.pickup || "Loading Address..."}
              </h4>
            </div>
          </div>

          {/* Destination Address */}
          <div className="flex items-start gap-4 p-1">
            <i className="ri-map-pin-2-fill text-lg text-red-600 flex-shrink-0"></i>
            <div className="flex flex-col min-w-0">
              <p className="text-xs font-semibold text-gray-500 uppercase">
                Destination
              </p>
              <h4 className="text-sm font-medium text-gray-900 truncate">
                {props.ride?.destination || "Loading Address..."}
              </h4>
            </div>
          </div>
        </div>

        {/* Fare and Payment */}
        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl border border-gray-200 flex-shrink-0">
          <div className="flex flex-col">
            <p className="text-xs font-semibold text-gray-500 uppercase">
              Final Fare
            </p>
            <h3 className="text-xl font-bold text-gray-900">₹{finalFare}</h3>
          </div>
          <div className="flex flex-col items-end">
            <p className="text-xs font-semibold text-gray-500 uppercase">
              Payment
            </p>
            <h4 className="text-sm font-medium text-gray-900">Cash</h4>
          </div>
        </div>
      </div>

      {/* 6. Contact Driver Button (Black Theme) */}
      <div className="mt-auto flex-shrink-0">
        <button
          // 🛑 FIX: Changed bg-blue-600 to bg-black and hover:bg-gray-800
          className="w-full bg-black text-white text-base font-bold py-3 rounded-xl shadow-lg hover:bg-gray-800 transition-colors mt-3"
        >
          <i className="ri-phone-fill mr-2"></i> Contact Driver
        </button>
      </div>
    </div>
  );
};

export default WaitingForDriver;
