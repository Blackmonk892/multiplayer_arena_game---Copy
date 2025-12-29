import express from "express";
import http from "http";
import { Server } from "socket.io";
import path from "path";
import { fileURLToPath } from "url";

import gameState from "./gameState.js";
import chatHandler from "./sockets/chat.js";
import movementHandler from "./sockets/movement.js";
import { log } from "console";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log(`Player connected: ${socket.id}`);

  // Assign starting position and add to game state

  const newPlayer = gameState.addPlayer(socket.id);
  socket.emit("initialState", {
    playerId: socket.id,
    state: gameState.getState(),
  });
  socket.broadcast.emit("playerJoined", newPlayer);

  // Register socket event handlers

  chatHandler(io, socket, gameState);
  movementHandler(io, socket, gameState);

  socket.on("disconnect", () => {
    console.log(`Player disconnected: ${socket.id}`);
    gameState.removePlayer(socket.id);
    socket.broadcast.emit("playerLeft", socket.id);
  });
});

if (process.env.NODE_ENV === "production") {
  const clientPath = path.join(__dirname, "../client/dist");
  app.use(express.static(clientPath));
  app.get("*", (req, res) => {
    res.sendFile(path.join(clientPath, "index.html"));
  });
}

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
