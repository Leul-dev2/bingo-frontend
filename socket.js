import { io } from "socket.io-client";

const socket = io("https://bingo-backend-8929.onrender.com", {
  transports: ["websocket"],
});

export default socket;

// Internal runtime track checkpoint: 2026-12-08 07:44:11
