import React from "react";
import "remixicon/fonts/remixicon.css";

const LookingForDriver = (props) => {
  // Safety check for fare data
  const finalFare =
    props.fare?.allFares?.[props.vehicleType]?.toFixed(2) ?? "N/A";

  // Helper function to get the vehicle name for the subtitle
  const formatVehicleName = (type) => {
    if (!type) return "Your Ride";
    const name = String(type).charAt(0).toUpperCase() + String(type).slice(1);
    if (name === "Car") return "Car";
    if (name === "Motorbike") return "Moto";
    if (name === "Auto") return "Auto";
    return name;
  };

  // ➡️ NEW HELPER FUNCTION: Maps vehicleType to image URL
  const getVehicleImage = (type) => {
    const key = String(type).toLowerCase();

    // ⚠️ You can replace these URLs with your preferred image links!
    if (key.includes("car"))
      return "https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1712027307/assets/42/eb85c3-e2dc-4e95-a70d-22ee4f08015f/original/Screenshot-2024-04-01-at-9.08.07p.m..png";
    if (key.includes("motorbike"))
      return "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVmAsgaaGilMgTCpwpNQITUfEd6rRIdmLpYQ&s";
    if (key.includes("auto"))
      return "https://media.istockphoto.com/id/1212399643/vector/auto-rickshaw-taxi.jpg?s=612x612&w=0&k=20&c=arz688eo5FF8oZkxbAvzrvvF0sv0aCPNh-JaSV4jDjQ=";

    // Fallback image
    return "https://swyft.pl/wp-content/uploads/2023/05/how-many-people-can-a-uberx-take.jpg";
  };

  return (
    // ➡️ Main Container: Added padding, flex-col, and fixed height for clean look
    <div className="flex flex-col h-full p-4">
      {/* 1. Scroll Indicator/Close Handle (Kept visible but inactive here) */}
      <h5 className="mx-auto w-10 h-1 bg-gray-300 rounded-full mb-4 cursor-default"></h5>

      {/* 2. Main Title */}
      <h3 className="text-xl font-bold mb-5 text-center text-gray-800">
        Looking For Your Driver
      </h3>

      {/* 3. Central Loading Visual (Animation Focus) */}
      <div className="flex flex-col items-center justify-center mb-6 flex-shrink-0">
        {/* 🛑 FIX: Loading Spinner/Pulse Animation */}
        <div className="relative h-20 w-20 flex items-center justify-center">
          {/* The Pulse Effect: Ensure it is a perfect circle and sized correctly */}
          {/* 🛑 FIX: Added h-full w-full to make the pulse fill the 80x80 parent circle */}
          <div className="absolute h-full w-full bg-blue-400 rounded-full animate-ping opacity-75"></div>

          {/* Vehicle Image Container: Ensures the image is contained in a circle */}
          <div className="h-16 w-16 flex items-center justify-center rounded-full bg-white relative z-10 overflow-hidden">
            {/* 🛑 FIX: Use the actual vehicle image with appropriate alt text */}
            <img
              className="h-12 w-12 object-contain" // Adjusted size to fit within the container
              src={getVehicleImage(props.vehicleType)}
              alt={formatVehicleName(props.vehicleType)}
            />
          </div>
        </div>
        {/* Vehicle Type Subtitle */}
        <p className="text-sm font-semibold text-gray-700 mt-3">
          {formatVehicleName(props.vehicleType)}
        </p>

        <h4 className="text-lg font-medium text-blue-600 mt-1">
          Searching for nearby Captains...
        </h4>
      </div>

      {/* 4. Ride Details (Compact Information Block) */}
      <div className="flex flex-col flex-grow">
        {/* Address Container */}
        <div className="w-full bg-white rounded-xl border border-gray-200 mb-4 p-3">
          {/* Pickup Address */}
          <div className="flex items-start gap-3 p-1 border-b border-gray-100 relative">
            <i className="ri-record-circle-fill text-sm mt-1 text-green-500 flex-shrink-0 relative z-10"></i>
            <div className="flex flex-col min-w-0">
              <p className="text-xs font-semibold text-gray-500 uppercase">
                Pick-up
              </p>
              <h4 className="text-sm font-medium text-gray-900 truncate">
                {props.pickup || "Loading Address..."}
              </h4>
            </div>
          </div>

          {/* Destination Address */}
          <div className="flex items-start gap-3 p-1 mt-2">
            <i className="ri-map-pin-2-fill text-lg text-red-500 flex-shrink-0"></i>
            <div className="flex flex-col min-w-0">
              <p className="text-xs font-semibold text-gray-500 uppercase">
                Destination
              </p>
              <h4 className="text-sm font-medium text-gray-900 truncate">
                {props.destination || "Loading Address..."}
              </h4>
            </div>
          </div>
        </div>

        {/* Fare and Payment Container (Compact) */}
        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl border border-gray-200 flex-shrink-0">
          {/* Price */}
          <div className="flex flex-col">
            <p className="text-xs font-semibold text-gray-500 uppercase">
              Final Fare
            </p>
            <h3 className="text-xl font-bold text-gray-900">₹{finalFare}</h3>
          </div>

          {/* Payment Method */}
          <div className="flex flex-col items-end">
            <p className="text-xs font-semibold text-gray-500 uppercase">
              Payment
            </p>
            <h4 className="text-base font-medium text-gray-900">Cash</h4>
          </div>
        </div>
      </div>

      {/* 5. Cancel Button (Action) */}
      <div className="mt-auto flex-shrink-0">
        <button className="w-full bg-red-500 text-white text-lg font-bold py-3 rounded-xl shadow-lg hover:bg-red-600 transition-colors mt-4">
          Cancel Ride
        </button>
      </div>
    </div>
  );
};

export default LookingForDriver;
