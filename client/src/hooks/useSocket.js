import { useEffect, useRef, useCallback } from "react";
import { io } from "socket.io-client";

export default function useSocket({
  onInit,
  onChatMessage,
  onPlayerJoined,
  onPlayerLeft,
  onPlayerMoved,
}) {
  const socketRef = useRef(null);

  useEffect(() => {
    const socket = io(
      import.meta.env.VITE_SERVER_URL || "http://localhost:3000"
    );
    socketRef.current = socket;

    socket.on("initialState", (data) => onInit && onInit(data));
    socket.on("chatMessage", (msg) => onChatMessage && onChatMessage(msg));
    socket.on(
      "playerJoined",
      (player) => onPlayerJoined && onPlayerJoined(player)
    );
    socket.on("playerLeft", (id) => onPlayerLeft && onPlayerLeft(id));
    socket.on(
      "playerMoved",
      (player) => onPlayerMoved && onPlayerMoved(player)
    );

    return () => socket.disconnect();
  }, [onInit, onChatMessage, onPlayerJoined, onPlayerLeft, onPlayerMoved]);

  const sendMessage = useCallback((message) => {
    if (socketRef.current) socketRef.current.emit("chatMessage", message);
  }, []);

  const sendMovement = useCallback((direction) => {
    if (socketRef.current) socketRef.current.emit("move", direction);
  }, []);

  const sendArenaSize = useCallback(({ width, height }) => {
    if (socketRef.current)
      socketRef.current.emit("arenaSize", { width, height });
  }, []);

  return { sendMessage, sendMovement, sendArenaSize };
}
