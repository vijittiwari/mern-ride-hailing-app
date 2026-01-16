import React, { useEffect, useState, useRef } from "react";
import axios from "axios";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import "remixicon/fonts/remixicon.css";
import LocationSearchPanel from "../components/LocationSearchPanel";
import VehiclePanel from "../components/VehiclePanel";
import ConfirmedRide from "../components/ConfirmedRide";
import LookingForDriver from "../components/LookingForDriver";
import WaitingForDriver from "../components/WaitingForDriver";
import { SocketContext } from "../context/SocketContext";
import { useContext } from "react";
import { UserDataContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import LiveTracking from "../components/LiveTracking";

const Home = () => {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [panelOpen, setPanelOpen] = useState(false);
  const vehiclePanelRef = useRef(null);
  const confirmRideRef = useRef(null);
  const LookingRideRef = useRef(null);
  const panelRef = useRef(null);
  const WaitingForDriverRef = useRef(null);
  const panelCloseRef = useRef(null);
  const [vehiclePanel, setVehiclePanel] = useState(false);
  const [confirmRide, setConfirmRide] = useState(false);
  const [vehicleFound, setVehicleFound] = useState(false);
  const [waitingForDriver, setWaitingForDriver] = useState(false);
  const [pickupSuggestions, setPickupSuggestions] = useState([]);
  const [destinationSuggestions, setDestinationSuggestions] = useState([]);
  const [activeField, setActiveField] = useState(null);
  const [fare, setFare] = useState({});
  const [vehicleType, setVehicleType] = useState(null);
  const [ride, setRide] = useState(null);
  const [carbonEmissions, setCarbonEmissions] = useState({});
  const [aiSuggestion, setAiSuggestion] = useState("");

  const navigate = useNavigate();

  const { socket } = useContext(SocketContext);
  const { user, setUser } = useContext(UserDataContext);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Error parsing user from localStorage:", e);
      }
    }
  }, [setUser]);

  // ✅ Debug log for user
  useEffect(() => {
    console.log("🧠 User from context:", user);
  }, [user]);

  useEffect(() => {
    if (!socket || !user?._id) return;

    console.log("🟢 Joining socket:", user._id);
    socket.emit("join", { userType: "user", userId: user._id });

    // Optional: handle reconnection (if socket disconnects/reconnects)
    socket.on("connect", () => {
      console.log("🔁 Socket reconnected:", socket.id);
      socket.emit("join", { userType: "user", userId: user._id });
    });

    return () => {
      socket.off("connect");
    };
  }, [socket, user]);

  socket.on("ride-confirmed", (ride) => {
    setVehicleFound(false);
    setWaitingForDriver(true);
    setRide(ride);
  });

  socket.on("ride-started", (ride) => {
    console.log("ride");
    setWaitingForDriver(false);
    navigate("/riding", { state: { ride } }); // Updated navigate to include ride data
  });

  const handlePickupChange = async (e) => {
    const value = e.target.value;
    setPickup(value);

    if (!value.trim()) {
      setPickupSuggestions([]);
      return;
    }

    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/maps/get-suggestions`,
        {
          params: { input: value },
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      setPickupSuggestions(response.data.suggestions || []);
    } catch {
      setPickupSuggestions([]);
    }
  };

  const handleDestinationChange = async (e) => {
    const value = e.target.value;
    setDestination(value);

    if (!value.trim()) {
      setDestinationSuggestions([]);
      return;
    }

    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/maps/get-suggestions`,
        {
          params: { input: value },
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      setDestinationSuggestions(response.data.suggestions || []);
    } catch {
      setDestinationSuggestions([]);
    }
  };

  const submitHandler = (e) => {
    e.preventDefault();
  };

  useGSAP(
    function () {
      if (panelOpen) {
        gsap.to(panelRef.current, {
          duration: 0.5,
          height: "70%",
          ease: "power2.inOut",
        });
        gsap.to(panelCloseRef.current, {
          opacity: 1,
        });
      } else {
        gsap.to(panelRef.current, {
          duration: 0.5,
          height: "0%",
          ease: "power2.inOut",
        });
        gsap.to(panelCloseRef.current, {
          opacity: 0,
        });
      }
    },
    [panelOpen]
  );

  useGSAP(
    function () {
      if (vehiclePanel) {
        gsap.to(vehiclePanelRef.current, {
          duration: 0.5,
          translateY: "0%",
          ease: "power2.inOut",
        });
      } else {
        gsap.to(vehiclePanelRef.current, {
          duration: 0.5,
          translateY: "100%",
          ease: "power2.inOut",
        });
      }
    },
    [vehiclePanel]
  );

  useGSAP(
    function () {
      if (confirmRide) {
        gsap.to(confirmRideRef.current, {
          duration: 0.5,
          translateY: "0%",
          ease: "power2.inOut",
        });
      } else {
        gsap.to(confirmRideRef.current, {
          duration: 0.5,
          translateY: "100%",
          ease: "power2.inOut",
        });
      }
    },
    [confirmRide]
  );

  useGSAP(
    function () {
      if (vehicleFound) {
        gsap.to(LookingRideRef.current, {
          duration: 0.5,
          translateY: "0%",
          ease: "power2.inOut",
        });
      } else {
        gsap.to(LookingRideRef.current, {
          duration: 0.5,
          translateY: "100%",
          ease: "power2.inOut",
        });
      }
    },
    [vehicleFound]
  );

  useGSAP(
    function () {
      if (waitingForDriver) {
        gsap.to(WaitingForDriverRef.current, {
          duration: 0.5,
          translateY: "0%",
          ease: "power2.inOut",
        });
      } else {
        gsap.to(WaitingForDriverRef.current, {
          duration: 0.5,
          translateY: "100%",
          ease: "power2.inOut",
        });
      }
    },
    [waitingForDriver]
  );

  async function findTrip() {
    setVehiclePanel(true);
    setPanelOpen(false);

    const response = await axios.get(
      `${import.meta.env.VITE_BASE_URL}/rides/get-fare`,
      {
        params: { pickup, destination },
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    console.log(response.data);
    setFare(response.data);
    setCarbonEmissions(response.data.carbonEmissions || {});
    setAiSuggestion(response.data.bestVehicleSuggestion || "");
  }

  async function createRide() {
    const response = await axios.post(
      `${import.meta.env.VITE_BASE_URL}/rides/create`,
      {
        pickup,
        destination,
        vehicleType,
      },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    console.log(response.data);
  }

  return (
    <div className="h-screen relative overflow-hidden">
      {/* ➡️ Menu Icon (Replacing the large Uber-style image for a cleaner header) */}
      <div
        className="absolute left-5 top-5 z-20"
        onClick={() => navigate("/profile")}
      >
        <i className="ri-menu-line text-2xl p-2 bg-white rounded-full shadow-md cursor-pointer"></i>
      </div>

      <div className="h-screen w-screen">
        {/* image for temporary use  */}
        <LiveTracking role="user" showSOS={false} />
      </div>

      {/* ➡️ Main Booking Panel: Elevated and Rounded */}
      <div className="flex flex-col justify-end h-screen absolute top-0 w-full pointer-events-none">
        <div
          className="p-6 bg-white relative rounded-t-3xl shadow-2xl pointer-events-auto"
          style={{ minHeight: "220px" }} // Give it a minimum height for better look
        >
          <h5
            ref={panelCloseRef}
            onClick={() => {
              setPanelOpen(false);
            }}
            className="absolute opacity-0 right-6 top-6 text-2xl text-gray-500 hover:text-gray-900 transition-colors cursor-pointer z-10"
          >
            <i className="ri-close-line"></i>{" "}
            {/* Changed to a cleaner 'close' icon */}
          </h5>
          <h4 className="text-2xl font-bold mb-4">Where to?</h4>{" "}
          {/* Changed 'Find a trip' to 'Where to?' */}
          <form
            className="relative"
            onSubmit={(e) => {
              submitHandler(e);
            }}
          >
            {/* ➡️ Vertical Connector Line and Icons (Visual Pick-up/Destination markers) */}
            <div className="absolute left-4 top-[50%] -translate-y-1/2 flex flex-col items-center z-10">
              <i className="ri-circle-fill text-green-500 text-sm"></i>{" "}
              {/* Pickup Pin */}
              <div className="h-8 w-[2px] bg-gray-300"></div>{" "}
              {/* Connecting Line */}
              <i className="ri-square-fill text-red-500 text-sm"></i>{" "}
              {/* Destination Pin */}
            </div>

            {/* ➡️ Pickup Input */}
            <input
              onClick={() => {
                setPanelOpen(true);
                setActiveField("pickup");
              }}
              value={pickup}
              onChange={handlePickupChange}
              className="bg-gray-100 pl-10 pr-4 py-3 text-lg rounded-xl w-full border-2 border-transparent focus:border-blue-500 transition-colors placeholder-gray-500"
              type="text"
              placeholder="Add a pick-up location"
            />
            {/* ➡️ Destination Input */}
            <input
              onClick={() => {
                setPanelOpen(true);
                setActiveField("destination");
              }}
              value={destination}
              onChange={handleDestinationChange}
              className="bg-gray-100 pl-10 pr-4 py-3 text-lg rounded-xl w-full mt-3 border-2 border-transparent focus:border-blue-500 transition-colors placeholder-gray-500"
              type="text"
              placeholder="Enter your destination"
            />
          </form>
          {/* ➡️ Find Trip Button: Solid and prominent */}
          <button
            onClick={findTrip}
            className="bg-black text-white text-lg font-semibold px-4 py-3 rounded-xl mt-6 w-full shadow-lg hover:bg-gray-800 transition-colors"
          >
            Find Ride
          </button>
        </div>

        {/* Location Search Panel (Logic for dynamic height remains) */}
        <div ref={panelRef} className="bg-white h-0 pointer-events-auto">
          <LocationSearchPanel
            suggestions={
              activeField === "pickup"
                ? pickupSuggestions
                : destinationSuggestions
            }
            setPanelOpen={setPanelOpen}
            setPickup={setPickup}
            setDestination={setDestination}
            activeField={activeField}
            clearSuggestions={
              activeField === "pickup"
                ? () => setPickupSuggestions([])
                : () => setDestinationSuggestions([])
            }
          />
        </div>
      </div>

      {/* Vehicle Panel (No changes needed here) */}
      <div
        ref={vehiclePanelRef}
        className="fixed w-full z-10 bottom-0 px-3 py-8 bg-white rounded-t-3xl shadow-lg translate-y-full"
      >
        <VehiclePanel
          selectVehicle={setVehicleType}
          fare={fare}
          carbonEmission={carbonEmissions}
          setConfirmRide={setConfirmRide}
          setVehiclePanel={setVehiclePanel}
          aiSuggestion={aiSuggestion}
        />
      </div>

      {/* Confirmed Ride Panel (No changes needed here) */}
      <div
        ref={confirmRideRef}
        className="fixed w-full z-10 bottom-0 px-3 py-8 bg-white rounded-t-3xl shadow-lg translate-y-full"
      >
        <ConfirmedRide
          pickup={pickup}
          destination={destination}
          fare={fare}
          vehicleType={vehicleType}
          createRide={createRide}
          setConfirmRide={setConfirmRide}
          setVehicleFound={setVehicleFound}
        />
      </div>

      {/* Looking For Driver Panel (No changes needed here) */}
      <div
        ref={LookingRideRef}
        className="fixed w-full z-10 bottom-0 px-3 py-8 bg-white rounded-t-3xl shadow-lg translate-y-full"
      >
        <LookingForDriver
          pickup={pickup}
          destination={destination}
          fare={fare}
          vehicleType={vehicleType}
          createRide={createRide}
          setVehicleFound={setVehicleFound}
        />
      </div>

      {/* Waiting For Driver Panel (No changes needed here) */}
      <div
        ref={WaitingForDriverRef}
        className="fixed w-full z-10 bottom-0 px-3 py-8 bg-white rounded-t-3xl shadow-lg translate-y-full"
      >
        <WaitingForDriver
          ride={ride}
          setVehicleFound={setVehicleFound}
          setWaitingForDriver={setWaitingForDriver}
          waitingForDriver={waitingForDriver}
        />
      </div>
    </div>
  );
};

export default Home;
