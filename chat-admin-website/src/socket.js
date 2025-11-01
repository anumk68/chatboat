// src/socket.js
import { io } from "socket.io-client";

// Connect to backend socket
export const socket = io("/socket.io", {
  path: "/socket.io", // default Socket.io path
  transports: ["polling", "websocket"], // fallback to polling if ws fails
  withCredentials: true, // only if backend uses cookies/sessions
});
