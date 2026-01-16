// utils/MapUtils.js

let map = null;
let captainMarker = null;
let pickupMarker = null;
let destinationMarker = null;
let directionsService = null;
let directionsRenderer = null;

/**
 * Initialize Google Map
 */
export function initMap(container, center = { lat: 20.5937, lng: 78.9629 }) {
  if (!window.google) {
    console.error("Google Maps script not loaded");
    return;
  }

  map = new window.google.maps.Map(container, {
    center,
    zoom: 14,
  });

  directionsService = new window.google.maps.DirectionsService();
  directionsRenderer = new window.google.maps.DirectionsRenderer({
    suppressMarkers: true,
  });

  directionsRenderer.setMap(map);

  return map;
}

/**
 * Create captain marker (live moving)
 */
export function setCaptainMarker(position) {
  if (!map) return;

  if (!captainMarker) {
    captainMarker = new window.google.maps.Marker({
      position,
      map,
      icon: "/captain.png",
    });
  } else {
    captainMarker.setPosition(position);
  }
}

/**
 * Set pickup location marker
 */
export function setPickupMarker(position) {
  if (!map) return;

  pickupMarker = new window.google.maps.Marker({
    position,
    map,
    icon: "/pickup.png",
  });
}

/**
 * Set destination marker
 */
export function setDestinationMarker(position) {
  if (!map) return;

  destinationMarker = new window.google.maps.Marker({
    position,
    map,
    icon: "/destination.png",
  });
}

/**
 * Draw route polyline using Google Directions API
 */
export function drawRoute(start, end) {
  if (!directionsService || !directionsRenderer) return;

  const request = {
    origin: start,
    destination: end,
    travelMode: window.google.maps.TravelMode.DRIVING,
  };

  directionsService.route(request, (result, status) => {
    if (status === "OK") {
      directionsRenderer.setDirections(result);
    } else {
      console.error("Directions request failed:", status);
    }
  });
}

/**
 * Clear route polyline
 */
export function clearRoute() {
  if (directionsRenderer) {
    directionsRenderer.setDirections({ routes: [] });
  }
}

/**
 * Zoom map to show both captain and pickup/destination together
 */
export function fitToBounds(pointsArray) {
  if (!map || pointsArray.length === 0) return;

  const bounds = new window.google.maps.LatLngBounds();

  pointsArray.forEach((p) => bounds.extend(p));

  map.fitBounds(bounds);
}

/**
 * Expose items for debugging if needed
 */
export const MapState = {
  getMap: () => map,
  getCaptainMarker: () => captainMarker,
  getPickupMarker: () => pickupMarker,
  getDestinationMarker: () => destinationMarker,
};
