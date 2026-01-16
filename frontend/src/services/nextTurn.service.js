// Dummy service for frontend-only testing
const nextTurnService = {
  getNextTurn: async (routeId) => {
    // Return random dummy data for testing
    const directions = ["left", "right", "straight"];
    const streets = ["Main Street", "Park Avenue", "1st Street", "Broadway"];

    // If you want to simulate the turn changing, only update when the distance is low
    const distance = `${Math.floor(Math.random() * 500 + 100)}m`;

    return {
      direction: directions[Math.floor(Math.random() * directions.length)],
      distance: distance,
      street: streets[Math.floor(Math.random() * streets.length)],
    };
  },
};

export default nextTurnService;