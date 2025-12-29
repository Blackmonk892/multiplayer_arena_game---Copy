export default function movementHandler(io, socket, gameState) {
  socket.on("move", (direction) => {
    if (!["up", "down", "left", "right"].includes(direction)) return;

    const delta = { x: 0, y: 0 };
    if (direction === "up") delta.y = -1;
    if (direction === "down") delta.y = 1;
    if (direction === "left") delta.x = -1;
    if (direction === "right") delta.x = 1;

    gameState.updatePlayerPosition(socket.id, delta.x, delta.y);

    io.emit("playerMoved", {
      id: socket.id,
      x: gameState.players[socket.id].x,
      y: gameState.players[socket.id].y,
    });
  });
}
