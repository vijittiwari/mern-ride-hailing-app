import React, { useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import FinishRide from "../components/FinishRide";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import LiveTracking from "../components/LiveTracking";
import "remixicon/fonts/remixicon.css";



const CaptainRiding = () => {
  const [finishRidePanel, setFinishRidePanel] = useState(false);
  const finishRidePanelRef = useRef(null);
  const location = useLocation();
  const rideData = location.state?.ride || {
    _id: "dummy_ride_123",
    fare: 560.0,
    destination: "Durg, Chhattisgarh, India",
    pickup: "Bhilai, Chhattisgarh",
  };

  // GSAP Animation for Finish Ride Panel (LOGIC UNCHANGED)
  useGSAP(
    function () {
      if (finishRidePanel) {
        gsap.to(finishRidePanelRef.current, { transform: "translateY(0)" });
      } else {
        gsap.to(finishRidePanelRef.current, { transform: "translateY(100%)" });
      }
    },
    [finishRidePanel]
  );

 const formatDuration = (totalSeconds) => {
  // Convert seconds to total minutes. Use Math.round to handle fractions of a minute.
  const totalMinutes = Math.round(totalSeconds / 60); 

  if (!totalMinutes || totalMinutes < 1) {
    // If the duration is less than 1 minute
    return "< 1 min"; 
  }

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  
  let formattedTime = "";
  
  if (hours > 0) {
    formattedTime += `${hours} hr`;
    // Add a space if there are also minutes
    if (minutes > 0) {
      formattedTime += " ";
    }
  }

  // Always show minutes if total time is < 60 mins or if there are leftover minutes
  if (minutes > 0 || (hours === 0 && totalMinutes > 0)) {
    formattedTime += `${minutes} min`;
  }
  
  return formattedTime;
};

  // Mock data for new UI elements
 const currentEta = rideData.duration? formatDuration(rideData.duration): "12 min";
  const distanceRemaining = (rideData.distance / 1000)?.toFixed(1) || "8.5";
  const nextStop = rideData.destination || "Destination Address";
  const rideFare = rideData.fare?.toFixed(2) || "560.38";

  return (
    // The main container should cover the whole screen
    <div className="h-screen relative flex flex-col justify-end">
      {/* 2. Live Tracking Map (Background) */}
      {/* Set map to z-index 0 or lower. This must be the canvas. */}
      <div className="fixed top-0 left-0 w-screen h-screen z-0">
        <LiveTracking role="user" />
      </div>
      {/* 3. Interactive UI Layers Container */}
      {/* 🛑 FIX: This container MUST use pointer-events-none to allow clicks through to the map. 
         We use z-index 10 to layer it just above the map (z-index 0). */}
      <div className="fixed top-0 left-0 w-full h-full z-10 pointer-events-none">
        {/* A. Fixed Top Header (Must be clickable) */}
        <div className="p-4 flex items-center justify-between pointer-events-auto">
          <div className="h-10 w-10 bg-white flex items-center justify-center rounded-full shadow-md">
            <i className="ri-menu-line text-xl text-gray-800"></i>
          </div>

          <Link
            to="/captain-home"
            className="h-10 w-10 bg-white flex items-center justify-center rounded-full shadow-md"
          >
            <i className="text-xl ri-close-line text-red-600"></i>
          </Link>
        </div>

        {/* B. Bottom Trip Status Dashboard Container */}
        {/* This element must be positioned at the bottom but still respect pointer-events-none 
             of its parent. We position it absolutely at the bottom. */}
        <div className="absolute bottom-0 left-0 w-full">
          <div className="bg-white rounded-t-3xl shadow-2xl p-4 pt-6 pointer-events-auto">
            {" "}
            {/* ⬅️ RE-ENABLED CLICKS ONLY ON THE CARD */}
            {/* Pull-up Handle */}
            <div
              className="mx-auto w-10 h-1 bg-gray-300 rounded-full cursor-pointer mb-3"
              onClick={() => setFinishRidePanel(true)}
            ></div>
            {/* A. Next Stop Row */}
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-3">
                <i className="ri-map-pin-line text-2xl text-black"></i>
                <div className="flex flex-col">
                  <p className="text-xs font-semibold text-gray-500 uppercase">
                    Next Stop
                  </p>
                  <h4 className="font-bold text-lg text-gray-900 truncate">
                    {nextStop}
                  </h4>
                  <p className="text-xs font-semibold text-gray-500 uppercase">
                    ETA: {currentEta}
                  </p>
                </div>
              </div>
            </div>
            {/* B. Status & Action Button Row */}
            <div className="flex justify-between items-center">
              {/* Distance and Earnings Summary */}
              <div className="flex items-center gap-5">
                <div className="flex flex-col">
                  <p className="text-xs font-semibold text-gray-500 uppercase">
                    Remaining
                  </p>
                  <h4 className="text-xl font-bold text-gray-900">
                    {distanceRemaining} Km
                  </h4>
                </div>
                <div className="flex flex-col">
                  <p className="text-xs font-semibold text-gray-500 uppercase">
                    Earnings
                  </p>
                  <h4 className="text-xl font-bold text-green-600">
                    ₹{rideFare}
                  </h4>
                </div>
              </div>

              {/* Complete Ride Button */}
              <button
                onClick={() => setFinishRidePanel(true)}
                className="bg-green-600 text-white font-bold p-3 px-6 rounded-xl shadow-lg hover:bg-green-700 transition-colors pointer-events-auto"
              >
                Complete Ride
              </button>
            </div>
          </div>
        </div>
      </div>{" "}
      {/* End of Interactive UI Layers Container */}
      {/* 4. Finish Ride Panel (Must have the highest Z-index and pointer events) */}
      <div
        ref={finishRidePanelRef}
        className="fixed bottom-0 w-full bg-white px-3 py-10 pt-12 translate-y-full z-[999] pointer-events-auto"
      >
        <FinishRide ride={rideData} setFinishRidePanel={setFinishRidePanel} />
      </div>
    </div>
  );
};

export default CaptainRiding;
