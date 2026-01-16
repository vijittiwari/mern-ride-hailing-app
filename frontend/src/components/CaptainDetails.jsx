import React, { useContext } from "react";
import { CaptainDataContext } from "../context/CaptainContext";
import "remixicon/fonts/remixicon.css";

const CaptainDetails = () => {
  const { captain } = useContext(CaptainDataContext); 
  const captainName = captain?.fullname?.firstname || "Captain";
  const captainLastName = captain?.fullname?.lastname || "Driver";
  const totalTrips = captain?.totalRatedRides || 120;
  const rating = captain?.rating || 4.8;
  const hoursOnline = "10.0"; 
  const todaysEarnings = "290"; 
  
  return (
    <div className="flex flex-col gap-6">
      
      <div className="flex items-center justify-between border-b pb-4 border-gray-100">
        <div className="flex items-center justify-start gap-4">
          <div className="relative h-14 w-14 flex-shrink-0">
            <img
              className="h-full w-full rounded-full object-cover border-4 border-green-500"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvRWrKekNd1jIzEO5T0f6waTicZyEazCIAww&s"
              alt="Captain Profile"
            />
            <span className="absolute bottom-0 right-0 h-4 w-4 bg-green-500 border-2 border-white rounded-full"></span>
          </div>
          <h4 className="text-xl font-extrabold capitalize text-gray-900">
            {captainName} {captainLastName.charAt(0)}
          </h4>
        </div>
        
        <div className="text-right">
          <p className="text-xs text-gray-500 font-semibold uppercase">
            Today's Earnings
          </p>
          <h4 className="text-4xl font-extrabold text-green-600">
            ₹{todaysEarnings}
          </h4>
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-3">
        
        <div className="flex flex-col items-center bg-gray-50 p-3 rounded-xl shadow-sm border border-gray-100">
          <i className="ri-time-line text-2xl text-blue-500 mb-1"></i>
          <h5 className="text-lg font-bold text-gray-900">{hoursOnline} h</h5>
          <p className="text-xs text-gray-500 uppercase font-semibold">
            Online
          </p>
        </div>
        
        <div className="flex flex-col items-center bg-gray-50 p-3 rounded-xl shadow-sm border border-gray-100">
          <i className="ri-steering-2-line text-2xl text-red-500 mb-1"></i>
          <h5 className="text-lg font-bold text-gray-900">{totalTrips}</h5>
          <p className="text-xs text-gray-500 uppercase font-semibold">
            Total Trips
          </p>
        </div>
        
        <div className="flex flex-col items-center bg-gray-50 p-3 rounded-xl shadow-sm border border-gray-100">
          <i className="ri-star-fill text-2xl text-yellow-500 mb-1"></i>
          <h5 className="text-lg font-bold text-gray-900">{rating}</h5>
          <p className="text-xs text-gray-500 uppercase font-semibold">
            Rating
          </p>
        </div>
        
      </div>
    </div>
  );
};

export default CaptainDetails;