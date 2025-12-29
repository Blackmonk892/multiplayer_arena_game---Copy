// client/src/App.jsx
import React, { useState, useCallback } from "react";
import Arena from "./components/Arena.jsx";
import ChatSidebar from "./components/ChatSidebar.jsx";
import useSocket from "./hooks/useSocket.js";

export default function App() {
  const [players, setPlayers] = useState({});
  const [chatLog, setChatLog] = useState([]);
  const [playerId, setPlayerId] = useState(null);

  const handleInit = useCallback(({ playerId, state }) => {
    setPlayerId(playerId);
    setPlayers(state.players);
    setChatLog(state.chatLog);
  }, []);

  const handleChatMessage = useCallback((msg) => {
    setChatLog((prev) => [...prev, msg]);
  }, []);

  const handlePlayerJoined = useCallback((player) => {
    setPlayers((prev) => ({ ...prev, [player.id]: player }));
  }, []);

  const handlePlayerLeft = useCallback((id) => {
    setPlayers((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  }, []);

  const handlePlayerMoved = useCallback((player) => {
    setPlayers((prev) => ({
      ...prev,
      [player.id]: { ...prev[player.id], x: player.x, y: player.y },
    }));
  }, []);

  const { sendMessage, sendMovement, sendArenaSize } = useSocket({
    onInit: handleInit,
    onChatMessage: handleChatMessage,
    onPlayerJoined: handlePlayerJoined,
    onPlayerLeft: handlePlayerLeft,
    onPlayerMoved: handlePlayerMoved,
  });

  return (
    <div style={{ position: "relative", height: "100vh", width: "100vw" }}>
      <Arena
        players={players}
        playerId={playerId}
        onMove={sendMovement}
        sendArenaSize={sendArenaSize}
        cellSize={32} // adjust your cell size if needed
      />
      <ChatSidebar chatLog={chatLog} onSend={sendMessage} playerId={playerId} />
    </div>
  );
}
