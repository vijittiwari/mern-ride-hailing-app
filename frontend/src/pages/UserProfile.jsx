import React, { useEffect, useState } from "react";
import axios from "axios";

const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  // Function to calculate the available discount percentage
  const calculateDiscount = (points) => {
    // 10 points = 10% discount. Cap the discount at a reasonable level (e.g., 50%)
    const maxDiscount = 50; 
    const calculatedDiscount = Math.floor((points ?? 0) / 10) * 10;
    return Math.min(calculatedDiscount, maxDiscount); // Ensure it doesn't exceed the cap
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setError("No token found. Please login again.");
          return;
        }

        const res = await axios.get(
          `${import.meta.env.VITE_BASE_URL}/users/profile`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setUser(res.data.data || res.data.user || res.data);
      } catch (err) {
        console.log("Profile Fetch Error:", err);
        setError("Unable to load profile. Please login again.");
      }
    };

    fetchUser();
  }, []);

  // Calculate discount percentage based on fetched points
  const currentDiscount = user ? calculateDiscount(user.green_points) : 0;
  
  // --- Loading and Error States (Unchanged) ---
  if (error)
    return (
      <div className="h-screen flex justify-center items-center text-red-500 text-lg">
        {error}
      </div>
    );

  if (!user)
    return (
      <div className="h-screen flex justify-center items-center text-gray-600 text-lg">
        Loading Profile...
      </div>
    );
  // ---------------------------------------------

  return (
    <div className="h-screen bg-gray-50 flex justify-center items-center px-4">
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-sm border border-gray-100">
        <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800 border-b pb-3">
          User Profile
        </h2>

        <div className="space-y-4">
          <div className="flex justify-between items-center text-gray-700">
            <span className="font-medium">Name:</span>
            <span className="text-right">
              {user.fullname?.firstname} {user.fullname?.lastname}
            </span>
          </div>

          <div className="flex justify-between items-center text-gray-700">
            <span className="font-medium">Email:</span>
            <span className="text-right">{user.email}</span>
          </div>
        </div>

        {/* 🌿 Green Points and Discount Display Section 🌿 */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          
          {/* Points earned block */}
          <div className="flex justify-between items-center bg-green-50 p-3 rounded-t-lg border-l-4 border-green-600 mb-2">
            <span className="text-lg font-bold text-green-800 flex items-center">
              🌱 Total Green Points:
            </span>
            <span className="text-3xl font-extrabold text-green-700">
              {user.green_points ?? 0}
            </span>
          </div>
          
          {/* Discount Value Block */}
          <div className={`p-3 rounded-b-lg text-center ${currentDiscount > 0 ? 'bg-yellow-100 text-yellow-800 font-semibold' : 'bg-gray-100 text-gray-600 text-sm'}`}>
            {currentDiscount > 0 ? (
                <>
                    🎉 Your next ride discount: 
                    <span className="text-xl font-extrabold ml-1">{currentDiscount}% OFF!</span>
                </>
            ) : (
                <>
                    Earn **{10 - ((user.green_points ?? 0) % 10)}** more points for your first discount!
                </>
            )}
          </div>
        </div>
        {/* ------------------------------------------- */}

        <button
          onClick={() => {
            window.location.href = "/home";
          }}
          className="bg-black text-white hover:bg-gray-800 w-full mt-8 py-3 rounded-lg font-medium transition duration-150"
        >
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default UserProfile;