export function calculateFuelConsumption(distance, vehicleType) {
    const avgMileage = {
        car: 18,        // 18 km per litre
        auto: 30,       // 30 km per litre
        motorbike: 40   // 40 km per litre
    };

    const mileage = avgMileage[vehicleType] || 18; // fallback car
    return distance / mileage; // litres used
}
