import React, { useRef, useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import CaptainDetails from "../components/CaptainDetails";
import RidePopUp from "../components/RidePopUp";
import ConfirmRidePopUp from "../components/ConfirmRidePopUp";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { SocketContext } from "../context/SocketContext";
import { CaptainDataContext } from "../context/CaptainContext";
import axios from "axios";
import LiveTracking from "../components/LiveTracking";

const CaptainHome = () => {
  const RidePopUpRef = useRef(null);
  const ConfirmRidePopUpRef = useRef(null);

  const [popUpRidePanel, setPopUpRidePanel] = useState(false);
  const [confirmRidePopUp, setConfirmRidePopUp] = useState(false);
  const [ride, setRide] = useState(null);
  const [isOnline, setIsOnline] = useState(false);

  const { socket } = useContext(SocketContext);
  const { captain } = useContext(CaptainDataContext);

  useEffect(() => {
    if (!socket || !captain?._id) return;

    console.log("🟢 Captain joining socket:", captain._id);

    socket.emit("join", {
      userId: captain._id,
      userType: "captain",
    });

    const updateLocation = () => {
      if (navigator.geolocation && isOnline) {
        navigator.geolocation.getCurrentPosition((position) => {
          socket.emit("update-location-captain", {
            userId: captain._id,
            location: {
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            },
          });
        });
      }
    };

    const locationInterval = setInterval(updateLocation, 10000);
    updateLocation();

    return () => clearInterval(locationInterval);
  }, [socket, captain?._id, isOnline]);

  socket.on("new-ride", (data) => {
    console.log(data);
    setRide(data);
    setPopUpRidePanel(true);
  });

  async function confirmRide() {
    const response = await axios.post(
      `${import.meta.env.VITE_BASE_URL}/rides/confirm`,
      {
        rideId: ride._id,
        captainId: captain._id,
      },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("captain_token")}`,
        },
      }
    );
    setPopUpRidePanel(false);
    setConfirmRidePopUp(true);
  }

  useGSAP(() => {
    gsap.to(RidePopUpRef.current, {
      duration: 0.5,
      translateY: popUpRidePanel ? "0%" : "100%",
      ease: "power2.inOut",
    });
  }, [popUpRidePanel]);

  useGSAP(() => {
    gsap.to(ConfirmRidePopUpRef.current, {
      duration: 0.5,
      translateY: confirmRidePopUp ? "0%" : "100%",
      ease: "power2.inOut",
    });
  }, [confirmRidePopUp]);

  const handleToggleOnline = () => {
    setIsOnline(!isOnline);
    console.log(
      `Captain status toggled to: ${!isOnline ? "Online" : "Offline"}`
    );
  };

  return (
    <div className="h-screen relative overflow-hidden bg-gray-50">
      <div className="h-full w-full absolute top-0 left-0 z-0">
        <LiveTracking role="captain" />
      </div>

      <div className="fixed top-0 left-0 w-full p-4 flex items-start justify-between z-30 pointer-events-none">
        

        <button
          onClick={handleToggleOnline}
          className={`px-4 py-2 rounded-full font-bold text-sm shadow-xl transition-all duration-300 pointer-events-auto ${
            isOnline ? "bg-green-500 text-white" : "bg-red-500 text-white"
          }`}
          style={{ marginTop: "350px" }}
        >
          {isOnline ? "GO OFFLINE" : "GO ONLINE"}
        </button>

        <Link
          to="/logout"
          className="h-10 w-10 bg-white flex items-center justify-center rounded-full shadow-lg transition-transform hover:scale-105 pointer-events-auto"
        >
          <i className="text-xl ri-logout-box-r-line text-red-600"></i>
        </Link>
      </div>

     

      <div className="fixed bottom-0 w-full z-20">
        <div className="bg-white rounded-t-3xl shadow-2xl p-6">
          <CaptainDetails />
        </div>
      </div>

      <div
        ref={RidePopUpRef}
        className="fixed w-full z-40 bottom-0 translate-y-full px-4 py-8 bg-white rounded-t-3xl shadow-xl"
      >
        <RidePopUp
          ride={ride}
          setPopUpRidePanel={setPopUpRidePanel}
          setConfirmRidePopUp={setConfirmRidePopUp}
          confirmRide={confirmRide}
        />
      </div>

      <div
        ref={ConfirmRidePopUpRef}
        className="fixed w-full z-40 bottom-0 h-full translate-y-full px-4 py-8 bg-white rounded-t-3xl shadow-2xl"
      >
        <ConfirmRidePopUp
          ride={ride}
          setPopUpRidePanel={setPopUpRidePanel}
          setConfirmRidePopUp={setConfirmRidePopUp}
        />
      </div>
    </div>
  );
};

export default CaptainHome;
