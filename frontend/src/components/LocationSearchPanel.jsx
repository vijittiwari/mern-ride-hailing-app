import React from 'react';

const LocationSearchPanel = ({
  suggestions,
  setPanelOpen,
  setPickup,
  setDestination,
  activeField,
  clearSuggestions
}) => {

  const handleSuggestionClick = (suggestion) => {
   
    // Update pickup/destination
    if (activeField === "pickup") {
      setPickup(suggestion);
    } else if (activeField === "destination") {
      setDestination(suggestion);
    }

    // Close the panel
    // setPanelOpen(false);

    // Clear suggestions so they don't show again
    clearSuggestions();
  };

  return (
    <div className="px-4 py-2">
      {suggestions.map((elem, idx) => (
        <div
          key={idx}
          onClick={() => handleSuggestionClick(elem)}
          className="flex gap-4 border-2 p-3 border-gray-100 active:border-black rounded-xl items-center my-2 cursor-pointer"
        >
          <h2 className='bg-gray-200 h-8 w-12 flex items-center justify-center rounded-full'>
            <i className="ri-map-pin-fill"></i>
          </h2>
          <h4 className='font-medium'>{elem}</h4>
        </div>
      ))}
    </div>
  );
}

export default LocationSearchPanel;
