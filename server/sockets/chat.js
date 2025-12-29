export default function chatHandler(io, socket, gameState) {
  socket.on("chatMessage", (message) => {
    if (message !== null && message.trim() !== "") {
      const entry = gameState.addChatMessage(socket.id, message.trim());
      io.emit("chatMessage", entry);
    }
  });
}
