import React from "react";

const VehiclePanel = (props) => {
  return (
    <div>
      <h5
        onClick={() => props.setVehiclePanel(false)}
        className="p-1 text-center w-[90%] absolute top-0"
      >
        <i className="text-3xl ri-arrow-down-s-line"></i>
      </h5>

      <h3 className="text-2xl font-semibold mb-5">Choose a Vehicle</h3>
      {/* ------- AI SUGGESTION BOX ------- */}
      {props.aiSuggestion && (
        <div className="p-2 bg-blue-100 border border-blue-300 rounded-xl mb-0">
          <h4 className="font-semibold text-blue-700">
            ⭐ AI Suggestion: {props.aiSuggestion.toUpperCase()}
          </h4>
          <p className="text-sm text-blue-600">
            Best option based on distance, cost & environmental impact.
          </p>
        </div>
      )}

      {/* -------- CAR -------- */}
      <div
        onClick={() => {
          props.setConfirmRide(true);
          props.selectVehicle("car");
          props.setVehiclePanel(false);
        }}
        className="flex flex-col border-2 border-transparent active:border-black rounded-xl mb-2 w-full p-3"
      >
        <div className="flex justify-between items-center">
          <img
            className="h-20"
            src="https://static.vecteezy.com/system/resources/previews/004/972/614/non_2x/a-simple-car-logo-or-icon-design-vector.jpg"
            alt=""
          />
          <div className="ml-2 w-1/2">
            <h4 className="font-medium text-base">
              Car <i className="ri-user-3-fill"> 4</i>
            </h4>
            <h5 className="font-medium text-sm">2 mins away</h5>
            <p className="font-normal text-xs text-gray-500">
              Affordable, compact
            </p>
          </div>
          <h2 className="text-xl font-semibold">
            ₹{props.fare.allFares?.car?.toFixed(0)}
          </h2>
        </div>

        {/* Carbon Emission Box */}
        <p className="mt-2 text-xs bg-green-100 border border-green-300 p-2 rounded-lg text-green-700">
          🌱 Carbon Emission:{" "}
          <span className="font-semibold">
            {(props.carbonEmission?.car ?? 0).toFixed(2)} kg CO₂
          </span>
        </p>
      </div>

      {/* -------- MOTORBIKE -------- */}
      <div
        onClick={() => {
          props.setConfirmRide(true);
          props.selectVehicle("motorbike");
          props.setVehiclePanel(false);
        }}
        className="flex flex-col border-2 border-transparent active:border-black rounded-xl mb-2 w-full p-3"
      >
        <div className="flex justify-between items-center">
          <img
            className="h-11"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVmAsgaaGilMgTCpwpNQITUfEd6rRIdmLpYQ&s"
            alt=""
          />
          <div className="-ml-2 w-1/2">
            <h4 className="font-medium text-base">
              Moto <i className="ri-user-3-fill"> 1</i>
            </h4>
            <h5 className="font-medium text-sm">3 mins away</h5>
            <p className="font-normal text-xs text-gray-500">
              Affordable motorcycle rides
            </p>
          </div>
          <h2 className="text-xl font-semibold">
            ₹{props.fare.allFares?.motorbike?.toFixed(0)}
          </h2>
        </div>

        <p className="mt-2 text-xs bg-green-100 border border-green-300 p-2 rounded-lg text-green-700">
          🌱 Carbon Emission:{" "}
          <span className="font-semibold">
            {(props.carbonEmission?.motorbike ?? 0).toFixed(2)} kg CO₂
          </span>
        </p>
      </div>

      {/* -------- AUTO -------- */}
      <div
        onClick={() => {
          props.setConfirmRide(true);
          props.selectVehicle("auto");
          props.setVehiclePanel(false);
        }}
        className="flex flex-col border-2 border-transparent active:border-black rounded-xl mb-2 w-full p-3"
      >
        <div className="flex justify-between items-center">
          <img
            className="h-13"
            src="https://www.lohiaauto.com/proslider/iceslider.png"
            alt=""
          />
          <div className="ml-2 w-1/2">
            <h4 className="font-medium text-base">
              Auto <i className="ri-user-3-fill"> 3</i>
            </h4>
            <h5 className="font-medium text-sm">5 mins away</h5>
            <p className="font-normal text-xs text-gray-500">
              Affordable Auto rides
            </p>
          </div>
          <h2 className="text-xl font-semibold">
            ₹{props.fare.allFares?.auto?.toFixed(0)}
          </h2>
        </div>

        <p className="mt-2 text-xs bg-green-100 border border-green-300 p-2 rounded-lg text-green-700">
          🌱 Carbon Emission:{" "}
          <span className="font-semibold">
            {(props.carbonEmission?.auto ?? 0).toFixed(2)} kg CO₂
          </span>
        </p>
      </div>
    </div>
  );
};

export default VehiclePanel;

