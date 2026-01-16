import User from '../models/user.model.js'; // 
/**
 * Awards Green Points to a user based on the CO2 emission savings of their ride.
 * This is triggered upon successful ride completion.
 * * @param {string} userId - The ID of the user (rider).
 * @param {number} actualCO2Emission - The CO2 emission of the chosen vehicle (kg).
 * @param {number} standardCO2Baseline - The CO2 emission of the highest-emitting vehicle (kg) for the route.
 */
export const awardGreenPoints = async (userId, actualCO2Emission, standardCO2Baseline) => {
   
    const POINT_MULTIPLIER = 0.5; 
    
    
    if (typeof actualCO2Emission !== 'number' || typeof standardCO2Baseline !== 'number' || standardCO2Baseline <= 0) {
        console.error("[EcoRewards] Invalid emission data provided. Aborting points award.");
        return;
    }

    
    const co2Saved = standardCO2Baseline - actualCO2Emission;
    
    if (co2Saved <= 0) {
        console.log(`[EcoRewards] No CO2 savings achieved (${co2Saved.toFixed(2)} kg). No points awarded.`);
        return;
    }

   
    const calculatedPoints = Math.round(co2Saved * POINT_MULTIPLIER);
    const pointsToAward = Math.max(calculatedPoints, 1); 

    try {
       
        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { $inc: { green_points: pointsToAward } }, 
            { new: true, select: 'green_points' }
        );

        if (updatedUser) {
            console.log(`[EcoRewards] User ${userId} saved ${co2Saved.toFixed(2)} kg CO2 and was awarded ${pointsToAward} Green Points.`);
        }

    } catch (error) {
        console.error("[EcoRewards] CRITICAL Error awarding green points:", error);
    }
};