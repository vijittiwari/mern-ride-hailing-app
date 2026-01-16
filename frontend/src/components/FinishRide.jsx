import React from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import 'remixicon/fonts/remixicon.css';

const FinishRide = (props) => {

    const navigate = useNavigate();

    async function endRide() {
        // ⚠️ LOGIC REMAINS UNCHANGED ⚠️
        const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/rides/end-ride`, {
            rideId: props.ride._id
        }, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('captain_token')}`
            }
        })

        if (response.status === 200) {
            navigate('/captain-home')
        }
    }

    // Safety checks and data formatting
    const passengerFirstName = props.ride?.user?.fullname?.firstname || 'Passenger';
    const rideFare = props.ride?.fare?.toFixed(2) || '0.00';
    const rideDistanceKm = props.ride?.distance ? (props.ride.distance / 1000).toFixed(1) : 'N/A'; 

    return (
        <div className="flex flex-col h-full p-4"> 
            
            {/* 1. Close Handle */}
            <h5 
                className='mx-auto w-10 h-1 bg-gray-300 rounded-full cursor-pointer mb-5 flex-shrink-0' 
                onClick={() => {
                    props.setFinishRidePanel(false)
                }}
            ></h5>

            {/* 2. Title */}
            <h3 className='text-xl font-bold mb-6 text-center text-gray-800 flex-shrink-0'>Confirm & End Trip</h3>
            
            {/* 3. Passenger Summary Card */}
            <div className='flex items-center justify-between p-3 bg-gray-100 rounded-xl shadow-sm mb-5 flex-shrink-0'>
                <div className='flex items-center gap-3 '>
                    <img 
                        className='h-10 w-10 rounded-full object-cover border-2 border-green-600 flex-shrink-0' 
                        src="https://i.pinimg.com/236x/af/26/28/af26280b0ca305be47df0b799ed1b12b.jpg" 
                        alt="Passenger Profile" 
                    />
                    <h2 className='text-lg font-bold capitalize text-gray-900'>{passengerFirstName}</h2>
                </div>
                {/* Distance Display */}
                <div className='text-right'>
                    <h5 className='text-lg font-bold text-gray-900'>{rideDistanceKm} KM</h5>
                    <p className='text-xs text-gray-500'>Distance</p>
                </div>
            </div>
            
            {/* 4. Fare & Address Summary */}
            <div className='flex flex-col flex-grow overflow-y-auto pr-1'>

                {/* 💰 FARE HIGHLIGHT BLOCK - 🛑 FIX: Changed bg-black to bg-gray-800 */}
                <div className='flex items-center justify-between p-4 mb-4 bg-gray-800 rounded-xl shadow-lg text-white flex-shrink-0'>
                    <div className='flex flex-col'>
                        <h4 className='text-sm font-semibold uppercase text-gray-200'>TOTAL FARE COLLECTED</h4>
                        {/* Huge, clean price display */}
                        <h3 className='text-4xl font-extrabold mt-1'>
                            ₹{rideFare}
                        </h3>
                    </div>
                    <div className='text-right'>
                         <p className='text-sm font-medium'>Cash Payment</p>
                         <i className="ri-wallet-3-fill text-xl mt-1"></i>
                    </div>
                </div>

                {/* Address Details Block */}
                <div className='w-full bg-white rounded-xl border border-gray-200 p-3'>
                    
                    {/* Pickup Address */}
                    <div className='flex items-start gap-4 p-2 border-b border-gray-100'>
                        <i className="ri-record-circle-fill text-sm mt-1 text-green-600 flex-shrink-0"></i>
                        <div className='flex flex-col min-w-0'>
                            <p className="text-xs font-semibold text-gray-500 uppercase">Pick-up</p>
                            <h4 className='text-sm font-medium text-gray-900 truncate'>{props.ride?.pickup || 'Loading Address...'}</h4>
                        </div>
                    </div>
                    
                    {/* Destination Address */}
                    <div className='flex items-start gap-4 p-2'>
                        <i className="ri-map-pin-2-fill text-lg text-red-600 flex-shrink-0"></i>
                        <div className='flex flex-col min-w-0'>
                            <p className="text-xs font-semibold text-gray-500 uppercase">Destination</p>
                            <h4 className='text-sm font-medium text-gray-900 truncate'>{props.ride?.destination || 'Loading Address...'}</h4>
                        </div>
                    </div>
                </div>
                
            </div>

            {/* 5. Finish Ride Button (Action) */}
            <div className='mt-auto w-full flex-shrink-0'>
                <button
                    onClick={endRide}
                    className='w-full mt-4 flex text-lg justify-center bg-green-600 text-white font-bold py-3 rounded-xl shadow-lg hover:bg-green-700 transition-colors'
                >
                    <i className="ri-check-line mr-2 text-xl"></i> Finish Ride
                </button>
            </div>
        </div>
    )
}

export default FinishRide;