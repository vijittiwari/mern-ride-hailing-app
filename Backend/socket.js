import { Server } from "socket.io";
import usermodel from "./models/user.model.js";
import captainmodel from "./models/captain.model.js";

let io;

export function initializeSocket(server) {
  io = new Server(server, {
    cors: { origin: "*", methods: ["GET", "POST"] },
  });

  io.on("connection", (socket) => {
    console.log("⚡ New socket connected:", socket.id);

    socket.on("join", async ({ userType, userId }) => {
      try {
        if (userType === "user") {
          await usermodel.findByIdAndUpdate(userId, { socketId: socket.id });
          console.log(`✅ user (${userId}) socket updated: ${socket.id}`);
        } else if (userType === "captain") {
          await captainmodel.findByIdAndUpdate(userId, { socketId: socket.id });
          console.log(`✅ captain (${userId}) socket updated: ${socket.id}`);
        }
      } catch (err) {
        console.error("❌ Error updating socket ID:", err);
      }
    });


   
socket.on('update-location-captain', async (data) => {
      const { userId, location } = data;

      // 1. Basic validation
      if (!location || typeof location.lat !== 'number' || typeof location.lng !== 'number') {
        return socket.emit('error', { message: 'Invalid or non-numeric location data received.' });
      }

      try {
        // 2. ⭐ FIX: Restructure the location data to GeoJSON Point format
        const geoJsonLocation = {
          type: 'Point',
          // Coordinates must be [Longitude, Latitude]
          coordinates: [location.lng, location.lat]
        };

        // 3. Update the document with the correct GeoJSON structure
        await captainmodel.findByIdAndUpdate(userId, {
          location: geoJsonLocation,
          // You might also update status here, e.g., status: 'active'
        }, { 
            new: true, 
            runValidators: true // Ensures Mongoose validates the GeoJSON structure
        });

      } catch (error) {
        console.error("❌ Error updating captain location:", error);
        socket.emit('error', { message: 'Failed to update location due to server error.' });
      }
    });


    socket.on("disconnect", async () => {
      try {
        await usermodel.updateMany({ socketId: socket.id }, { socketId: null });
        await captainmodel.updateMany({ socketId: socket.id }, { socketId: null });
        console.log(`⚠️ Socket disconnected: ${socket.id}`);
      } catch (err) {
        console.error("❌ Error clearing socketId:", err);
      }
    });
  });
}

const sendMessageToSocketId = (socketId, messageObject) => {

  console.log(messageObject);

  if (io) {
    io.to(socketId).emit(messageObject.event, messageObject.data);
  } else {
    console.log('Socket.io not initialized.');
  }
}

export { io, sendMessageToSocketId };
