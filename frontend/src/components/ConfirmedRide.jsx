import React from 'react';
import 'remixicon/fonts/remixicon.css';

const ConfirmedRide = ({ 
    pickup, 
    destination, 
    fare, 
    vehicleType, 
    createRide, 
    setConfirmRide, 
    setVehicleFound // Assuming this is called after successful booking
}) => {

    const finalFare = fare?.allFares?.[vehicleType]?.toFixed(2) ?? '0.00';
    
    const formatVehicleName = (type) => {
        if (!type) return 'Your Ride';
        const name = String(type).charAt(0).toUpperCase() + String(type).slice(1);
        if (name === 'Car') return 'Car';
        if (name === 'Motorbike') return 'Moto';
        if (name === 'Auto') return 'Auto';
        return name;
    };
    
    const getVehicleImage = (type) => {
        const key = String(type).toLowerCase();
        if (key.includes('car')) return "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQV8w40s0Yjw4SZwwaeCR_aMklIgmRFfxt3hw&s";
        if (key.includes('motor')) return "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVmAsgaaGilMgTCpwpNQITUfEd6rRIdmLpYQ&s";
        if (key.includes('auto')) return "https://media.istockphoto.com/id/1212399643/vector/auto-rickshaw-taxi.jpg?s=612x612&w=0&k=20&c=arz688eo5FF8oZkxbAvzrvvF0sv0aCPNh-JaSV4jDjQ=";
        return "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQV8w40s0Yjw4SZwwaeCR_aMklIgmRFfxt3hw&s"; // Default to car image
    };
    
    return (
        // 🛑 FIX: Removed h-full and max-h-screen to let content define height
        <div className="flex flex-col p-4"> 
            
            {/* 1. Close/Handle Indicator */}
            {/* Changed from 'ri-menu-line' placeholder to a clean handle design */}
            <div 
                onClick={() => setConfirmRide(false)}
                className="mx-auto w-10 h-1 bg-gray-300 rounded-full cursor-pointer mb-5 flex-shrink-0"
            ></div>
            
            {/* 🛑 FIX: Reduced font size and removed mb-6 */}
            <h3 className="text-xl font-bold mb-4 text-center flex-shrink-0">Confirm Your Ride</h3>
            
            {/* 2. Vehicle and AI Suggestion Summary */}
            {/* 🛑 FIX: Reduced padding and margin */}
            <div className="bg-gray-50 p-3 rounded-xl mb-4 shadow-sm flex items-center justify-between">
                
                {/* Vehicle Details */}
                <div className="flex flex-col">
                    <h4 className="font-bold text-lg text-gray-900">{formatVehicleName(vehicleType)}</h4>
                    {/* 🛑 FIX: Smaller description font */}
                    <p className="text-xs text-gray-500">Ready for pickup</p>
                </div>
                
                {/* Vehicle Image */}
                {/* 🛑 FIX: Reduced image size */}
                <img
                    className="h-10 w-auto object-contain"
                    src={getVehicleImage(vehicleType)}
                    alt={vehicleType}
                />
            </div>

            {/* 3. Journey Path */}
            {/* 🛑 FIX: Reduced padding and margin */}
            <div className="bg-white p-3 mb-4 border border-gray-200 rounded-xl shadow-sm">
                
                {/* Pick-up Location */}
                <div className="flex items-start mb-3 relative">
                    {/* Path Line */}
                    <div className="absolute left-[9.5px] top-4 bottom-[-8px] w-0.5 bg-gray-300"></div>
                    
                    {/* 🛑 FIX: Reduced icon size */}
                    <i className="ri-record-circle-fill text-green-500 text-lg mr-3 flex-shrink-0 relative z-10"></i>
                    <div className="flex flex-col">
                        <p className="text-xs font-semibold text-gray-500 uppercase">Pick-up Location</p>
                        {/* 🛑 FIX: Smaller address font */}
                        <h4 className="font-medium text-sm text-gray-900">{pickup || 'Address Loading...'}</h4> 
                    </div>
                </div>

                {/* Drop-off Location */}
                <div className="flex items-start">
                    {/* 🛑 FIX: Reduced icon size */}
                    <i className="ri-map-pin-2-fill text-red-500 text-lg mr-3 flex-shrink-0"></i>
                    <div className="flex flex-col">
                        <p className="text-xs font-semibold text-gray-500 uppercase">Destination</p>
                        {/* 🛑 FIX: Smaller address font */}
                        <h4 className="font-medium text-sm text-gray-900">{destination || 'Address Loading...'}</h4> 
                    </div>
                </div>
            </div>

            {/* 4. Payment and Fare */}
            {/* 🛑 FIX: Reduced padding and margin */}
            <div className="bg-white p-3 mb-6 rounded-xl border border-gray-200 shadow-md flex justify-between items-center flex-shrink-0">
                <div className="flex items-center gap-3">
                    <i className="ri-wallet-3-fill text-xl text-black"></i>
                    <div className="flex flex-col">
                         <h4 className="font-bold text-base">Cash</h4>
                         <span className="text-xs text-gray-500 font-medium">Payment Method</span>
                    </div>
                </div>
                
                {/* 💰 FINAL FARE: Adjusted size */}
                <div className='text-right'>
                     <h2 className="text-2xl font-extrabold text-green-600">
                         ₹{finalFare}
                     </h2>
                     <p className='text-xs text-gray-500'>Final Price</p>
                </div>
            </div>
            
            {/* 5. Confirm Button */}
            <button
                onClick={() => {
                    createRide();
                    setConfirmRide(false);
                    setVehicleFound(true);
                }}
                // 🛑 FIX: Reduced padding/font size
                className="w-full bg-green-600 text-white text-lg font-bold py-3 rounded-xl shadow-lg hover:bg-green-700 transition-colors flex-shrink-0"
            >
                Confirm Booking
            </button>

        </div>
    );
};

export default ConfirmedRide;