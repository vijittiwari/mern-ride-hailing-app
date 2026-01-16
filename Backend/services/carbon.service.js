export function calculateCarbonEmission(distance, vehicleType) {
    let mileage, emissionFactor;

    // India Standard emission factors
    if (vehicleType === "car") {
        mileage = 18;          // km per litre
        emissionFactor = 2.31; // kg CO₂ per litre
    }
    else if (vehicleType === "motorbike") {
        mileage = 40;
        emissionFactor = 1.90;
    }
    else if (vehicleType === "auto") {
        mileage = 25;
        emissionFactor = 2.10;
    }
    else if (vehicleType === "ev") {
        return 0; // Electric vehicles do not emit CO₂
    }
    else {
        return 0; // fallback
    }

    // Formula:
    // CO₂ Emission = (distance / mileage) × emissionFactor
    const carbon = (distance / mileage) * emissionFactor;

    return Number(carbon.toFixed(2)); // return in kg
}
