import React from "react";
// Ensure 'remixicon/fonts/remixicon.css' is imported globally in your project (e.g., App.css)

const NextTurnIndicator = ({ nextInstruction }) => {
  // Fallback instruction for development/testing
  const instruction = nextInstruction || {
    direction: "right",
    distance: "300m",
    street: "Main St",
  }; // --- Icon Mapping --- // Ensure you have ri-arrow-up-line for straight, etc., in your RemixIcon library.

  let iconClass = "ri-arrow-right-line";
  if (instruction.direction && instruction.direction.toLowerCase() === "left") {
    iconClass = "ri-arrow-left-line";
  } else if (
    instruction.direction &&
    instruction.direction.toLowerCase() === "straight"
  ) {
    iconClass = "ri-arrow-up-line";
  }

  return (
    // Outer container: dark, rounded, centered pill
    <div className="bg-black bg-opacity-85 text-white p-3 px-5 shadow-xl flex items-center justify-center mx-auto rounded-xl">
                  {/* Icon: Large and Bold for quick recognition */}     {" "}
      <i
        className={`${iconClass} text-4xl mr-4 font-bold`}
        aria-hidden="true"
      ></i>
                  {/* Text Content: Flex column for vertical stacking */}     {" "}
      <p className="flex flex-col items-start leading-tight">
                {/* Line 1: Direction and Distance (Most Prominent) */}       {" "}
        <span className="text-xl font-extrabold tracking-tight">
                    {instruction.direction.toUpperCase()}         {" "}
          <span className="text-lg font-normal ml-2">
            ({instruction.distance})
          </span>
                 {" "}
        </span>
                {/* Line 2: Street Name (Subtle) */}       {" "}
        <span className="text-sm font-light opacity-80 mt-1">
                    onto {instruction.street}       {" "}
        </span>
             {" "}
      </p>
         {" "}
    </div>
  );
};

export default NextTurnIndicator;
