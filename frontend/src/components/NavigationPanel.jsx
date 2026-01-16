import React, { useState, useEffect } from "react";
import NextTurnIndicator from "./NextTurnIndicator.jsx";
import nextTurnService from "../services/nextTurn.service.js";
import { motion, AnimatePresence } from "framer-motion";

const NavigationPanel = ({ routeId }) => {
  const [nextInstruction, setNextInstruction] = useState(null);

  useEffect(() => {
    const fetchNextTurn = async () => {
      // Ensure we have a route ID before fetching data
      if (!routeId) return;
      const data = await nextTurnService.getNextTurn(routeId);
      if (data) setNextInstruction(data);
    };

    fetchNextTurn();
    const interval = setInterval(fetchNextTurn, 5000); // refresh every 5s
    return () => clearInterval(interval);
  }, [routeId]);

  return (
    <div className="fixed top-20 w-full flex justify-center z-40 pointer-events-none">
    
      <AnimatePresence>
       
        {nextInstruction && (
          <motion.div
            key={
              nextInstruction.direction +
              nextInstruction.distance +
              nextInstruction.street
            }
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-auto"
          >
         <NextTurnIndicator nextInstruction={nextInstruction} />
       
          </motion.div>
        )}
      
       
      </AnimatePresence>
    
    </div>
  );
};

export default NavigationPanel;
