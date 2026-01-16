import React from "react";
import "remixicon/fonts/remixicon.css";

const RidePopUp = (props) => {
  // Safety checks for data extraction
  const passengerName =
    props.ride?.user?.fullname?.firstname +
      " " +
      props.ride?.user?.fullname?.lastname || "Passenger";
  const totalDistanceKm = (props.ride?.distance / 1000)?.toFixed(1) || "N/A";
  const fareAmount = props.ride?.fare?.toFixed(2) || "0.00"; // Default to 0.00 for currency
  const fuelConsumptionL = props.ride?.fuelConsumption?.toFixed(2) || "N/A";

  return (
    // ➡️ Main Container: Adjusted padding for overall compactness
    <div className="flex flex-col h-full p-3">
      {/* 1. Scroll Indicator/Close Handle */}
      <h5
        className="mx-auto w-10 h-1 bg-gray-300 rounded-full cursor-pointer mb-4" // Reduced margin-bottom
        onClick={() => {
          props.setPopUpRidePanel(false);
        }}
      ></h5>

      {/* 🛑 FIX: Reduced font size and mb-4 */}
      <h3 className="text-xl font-bold mb-4 text-center text-gray-800">
        New Ride Available
      </h3>

      {/* 2. Passenger Info & Distance */}
      {/* 🛑 FIX: Reduced padding and margin-bottom */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-200">
        <div className="flex items-center justify-start gap-2">
          {" "}
          {/* Reduced gap */}
          <img
            className="h-10 w-10 rounded-full object-cover border-2 border-green-500 flex-shrink-0" // Reduced image size
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTbqkj7uqS4RFpZZfPRu50xIJY9gss2dqAOg&s"
            alt="Passenger Profile"
          />
          {/* 🛑 FIX: Reduced font size */}
          <h5 className="text-lg font-extrabold capitalize">{passengerName}</h5>
        </div>

        {/* ➡️ HIGHLIGHTED DISTANCE */}
        <div className="text-right">
          {/* 🛑 FIX: Reduced font size */}
          <h5 className="text-xl font-bold text-gray-900">
            {totalDistanceKm} KM
          </h5>
          <p className="text-xs text-gray-500">Trip Distance</p>
        </div>
      </div>

      {/* 3. Route, Fare, and Fuel Details Block */}
      <div className="flex flex-col flex-grow overflow-y-auto pr-1">
        {" "}
        {/* Reduced right padding */}
        {/* ➡️ Route Details (Pickup & Destination) */}
        {/* 🛑 FIX: Reduced padding and margin-bottom */}
        <div className="bg-white p-3 mb-3 rounded-xl border border-gray-200">
          {/* Pickup */}
          <div className="flex items-start gap-3 p-1 relative">
            {" "}
            {/* Reduced padding/gap */}
            {/* Vertical Path Line */}
            <div className="absolute left-2.5 top-4 bottom-[-8px] w-0.5 bg-gray-300"></div>{" "}
            {/* Adjusted position */}
            {/* 🛑 FIX: Reduced icon size */}
            <i className="ri-record-circle-fill text-base mt-1 text-green-600 flex-shrink-0 relative z-10"></i>
            <div className="flex flex-col min-w-0">
              <p className="text-xs font-semibold text-gray-500 uppercase">
                Pickup
              </p>
              {/* 🛑 FIX: Smaller address font */}
              <h4 className="text-sm font-medium text-gray-900 truncate">
                {props.ride?.pickup}
              </h4>
            </div>
          </div>

          {/* Destination */}
          <div className="flex items-start gap-3 p-1 mt-2">
            {" "}
            {/* Reduced padding/gap */}
            {/* 🛑 FIX: Reduced icon size */}
            <i className="ri-map-pin-2-fill text-lg text-red-600 flex-shrink-0"></i>
            <div className="flex flex-col min-w-0">
              <p className="text-xs font-semibold text-gray-500 uppercase">
                Destination
              </p>
              {/* 🛑 FIX: Smaller address font */}
              <h4 className="text-sm font-medium text-gray-900 truncate">
                {props.ride?.destination}
              </h4>
            </div>
          </div>
        </div>
        {/* ➡️ Fare and Fuel Grid */}
        {/* 🛑 FIX: Reduced gap and margin-bottom */}
        <div className="grid grid-cols-2 gap-2 mb-4 flex-shrink-0">
          {/* 💰 FARE (Highlighted Box) - More compact */}
          <div className="flex flex-col justify-center p-2 bg-green-500 text-white rounded-xl shadow-lg">
            {" "}
            {/* Reduced p-3 to p-2 */}
            <h4 className="text-xl font-extrabold">₹{fareAmount}</h4>{" "}
            {/* Reduced text-2xl to text-xl */}
            <p className="text-xs font-medium">Total Earning</p>
          </div>

          {/* ⛽ Fuel Consumption - More compact */}
          <div className="flex flex-col justify-center p-2 bg-gray-100 rounded-xl border border-gray-300">
            {" "}
            {/* Reduced p-3 to p-2 */}
            <h4 className="text-base font-bold text-gray-900">
              {fuelConsumptionL} L
            </h4>{" "}
            {/* Reduced text-lg to text-base */}
            <p className="text-xs text-gray-600">Estimated Fuel</p>
          </div>
        </div>
        {/* 💵 Payment Method (Cash) */}
        {/* 🛑 FIX: Reduced padding and margin-bottom */}
        <div className="flex items-center justify-between p-3 bg-white border rounded-xl shadow-sm flex-shrink-0">
          <div className="flex items-center gap-2">
            {" "}
            {/* Reduced gap */}
            <i className="ri-wallet-3-fill text-xl text-gray-700"></i>
            <h3 className="text-base font-bold">Cash</h3>
          </div>
          <p className="text-sm text-gray-500 font-medium">Payment Method</p>
        </div>
      </div>

      {/* 4. Action Buttons (Fixed at bottom with high contrast) */}
      {/* 🛑 FIX: Added mt-4 for gap between "Cash" and buttons */}
      <div className="flex items-center justify-between w-full gap-3 mt-4 flex-shrink-0">
        {/* ❌ IGNORE BUTTON */}
        <button
          onClick={() => props.setPopUpRidePanel(false)}
          className="flex-1 bg-gray-200 text-gray-700 text-base font-semibold py-2.5 rounded-xl hover:bg-gray-300 transition-colors shadow-sm" // Reduced padding and font size
        >
          Ignore
        </button>

        {/* ✅ ACCEPT BUTTON */}
        <button
          onClick={() => {
            // ⚠️ Logic remains UNCHANGED
            props.setConfirmRidePopUp(true);
            props.confirmRide();
          }}
          className="flex-1 bg-green-600 text-white text-base font-bold py-2.5 rounded-xl shadow-lg hover:bg-green-700 transition-colors" // Reduced padding and font size
        >
          Accept
        </button>
      </div>
    </div>
  );
};

export default RidePopUp;
