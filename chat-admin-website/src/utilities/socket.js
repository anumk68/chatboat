// src/utilities/socket.js
import { io } from "socket.io-client";

// connect to your Node.js socket server
const socket = io("http://localhost:6001", {
  transports: ["websocket"],
  reconnection: true,
});

export default socket;
