// services/aiSuggestion.service.js
export function getBestVehicle(distanceMeters, fares, emissions) {
  // normalize distance to km
  const distanceKm = Number(distanceMeters) / 1000;

  // Defensive: ensure numbers
  const f = {
    car: Number(fares.car || 0),
    motorbike: Number(fares.motorbike || fares.motorbike || 0),
    auto: Number(fares.auto || 0)
  };
  const e = {
    car: Number(emissions.car || 0),
    motorbike: Number(emissions.motorbike || 0),
    auto: Number(emissions.auto || 0)
  };

  // Simple weighted score (you can tune weights)
  // lower score = better recommendation
  const scores = {
    car: f.car * 0.6 + e.car * 0.3 + distanceKm * 0.1,
    motorbike: f.motorbike * 0.6 + e.motorbike * 0.3 + distanceKm * 0.1,
    auto: f.auto * 0.6 + e.auto * 0.3 + distanceKm * 0.1
  };

  // pick vehicle with minimum score
  return Object.keys(scores).reduce((a, b) => (scores[a] < scores[b] ? a : b));
}
