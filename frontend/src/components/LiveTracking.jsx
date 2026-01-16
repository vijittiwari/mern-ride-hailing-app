import React, { useState, useEffect, useCallback } from "react";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import { darkMap, lightMap } from "../utils/mapStyles";

const containerStyle = {
  width: "100%",
  height: "100%",
};

const libraries = ["places"];

const center = {
  lat: -3.745,
  lng: -38.523,
};

const MARKER_ICONS = {
  user: "https://maps.google.com/mapfiles/kml/shapes/man.png", // 👤 user icon
  captain: "https://maps.google.com/mapfiles/kml/shapes/cabs.png", // 🚗 car icon
  charging: "http://maps.google.com/mapfiles/ms/icons/green-dot.png", // ⚡ charging
};


const trafficLevels = {
  LOW: { text: "Low Traffic", color: "bg-green-500" },
  MODERATE: { text: "Moderate Traffic", color: "bg-yellow-500" },
  HEAVY: { text: "Heavy Traffic", color: "bg-red-500" },
};

// ICON BUILDER
const createMarkerIcon = (url, size) => {
  if (
    typeof window.google === "undefined" ||
    !window.google.maps ||
    !window.google.maps.Size
  ) {
    return { url };
  }

  return {
    url: url,
    scaledSize: new window.google.maps.Size(size, size),
  };
};

// 💡 ACCEPTING THE showSOS PROP HERE
const LiveTracking = ({ role, showSOS = false }) => {
  const [currentPosition, setCurrentPosition] = useState(center);
  const [chargingStations, setChargingStations] = useState([]);
  const [mapInstance, setMapInstance] = useState(null);
  const [trafficLevel, setTrafficLevel] = useState("LOW");

  // ⭐ NEW — Dark Mode State
  const [isDarkMode, setIsDarkMode] = useState(false);

  // ⭐ NEW — Auto enable dark mode at night
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 19 || hour < 6) {
      setIsDarkMode(true);
    }
  }, []);

  // ⭐⭐⭐ NEW — SOS FUNCTION
  const handleSOS = () => {
    const liveLocation = `https://maps.google.com/?q=${currentPosition.lat},${currentPosition.lng}`;
    const liveRideLink = "https://yourapp.com/live/ride123"; // Replace with dynamic link

    const message = `SOS ALERT!
I feel unsafe.
My Live Location: ${liveLocation}
Track full ride here: ${liveRideLink}`;

    const whatsappURL = `https://wa.me/919685588368?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank");
  };

  // GEOLOCATION
  useEffect(() => {
    navigator.geolocation.getCurrentPosition((position) => {
      const { latitude, longitude } = position.coords;
      setCurrentPosition({ lat: latitude, lng: longitude });
    });

    const watchId = navigator.geolocation.watchPosition((position) => {
      const { latitude, longitude } = position.coords;
      setCurrentPosition({ lat: latitude, lng: longitude });
    });

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  const findChargingStations = useCallback(
    (map) => {
      if (!window.google || !window.google.maps || !window.google.maps.places)
        return;

      const service = new window.google.maps.places.PlacesService(map);

      const request = {
        location: currentPosition,
        radius: 3000, // 3KM radius
        type: "electric_vehicle_charging_station",
      };

      service.nearbySearch(request, (results, status) => {
        if (
          status === window.google.maps.places.PlacesServiceStatus.OK &&
          results
        ) {
          setChargingStations(
            results.map((place) => ({
              lat: place.geometry.location.lat(),
              lng: place.geometry.location.lng(),
              name: place.name,
            }))
          );
        } else {
          console.warn("Charging station search failed:", status);
          setChargingStations([]);
        }
      });
    },
    [currentPosition]
  );

  useEffect(() => {
    if (mapInstance && currentPosition.lat !== center.lat) {
      findChargingStations(mapInstance);
    }
  }, [mapInstance, currentPosition, findChargingStations]);

  const handleMapLoad = (map) => {
    setMapInstance(map);

    if (window.google && window.google.maps) {
      const trafficLayer = new window.google.maps.TrafficLayer();
      trafficLayer.setMap(map);
      setTrafficLevel("MODERATE");
    }
  };

  const mainMarkerIcon =
    role === "user" ? MARKER_ICONS.user : MARKER_ICONS.captain;
  const currentTraffic = trafficLevels[trafficLevel];

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      {/* ⭐ NEW — THEME SWITCHER BUTTON (Stays visible) */}
      <button
        onClick={() => setIsDarkMode(!isDarkMode)}
        className="absolute top-4 right-4 z-20 bg-black text-white px-3 py-1 rounded-full shadow"
        style={{ fontSize: "14px" }}
      >
        {isDarkMode ? "Light Mode" : "Dark Mode"}
      </button>

      {/* ⭐⭐⭐ SOS BUTTON CONDITIONAL RENDERING ⭐⭐⭐ */}
      {/* 💡 Display only if showSOS is true AND the role is 'user' */}
      {showSOS && role === "captain" && (
        <button
          onClick={handleSOS}
          className="absolute bottom-6 right-6 z-50 bg-red-600 text-white px-5 py-4 rounded-full shadow-xl font-bold text-lg animate-pulse"
          style={{ borderRadius: "50px" }}
        >
          SOS
        </button>
      )}
      {/* 🚨 End of SOS Button 🚨 */}

      <LoadScript
        googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API}
        libraries={libraries}
      >
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={currentPosition}
          zoom={15}
          onLoad={handleMapLoad}
          options={{
            mapTypeControl: false,
            fullscreenControl: false,
            styles: isDarkMode ? darkMap : lightMap,
          }}
        >
          <Marker
            position={currentPosition}
            icon={createMarkerIcon(mainMarkerIcon, 30)}
          />

          {chargingStations.map((station, index) => (
            <Marker
              key={`charge-${index}`}
              position={station}
              title={station.name}
              icon={createMarkerIcon(MARKER_ICONS.charging, 30)}
            />
          ))}
        </GoogleMap>
      </LoadScript>

      <div
        style={{
          position: "absolute",
          top: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10,
          pointerEvents: "none",
        }}
        className="p-2 px-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center space-x-2 transition-all duration-500 ease-in-out"
      >
        <span
          className={`h-3 w-3 rounded-full ${currentTraffic.color} animate-pulse shadow-md`}
        ></span>
        <p className="text-sm font-semibold text-gray-800">
          {currentTraffic.text}
        </p>
      </div>
    </div>
  );
};

export default LiveTracking;