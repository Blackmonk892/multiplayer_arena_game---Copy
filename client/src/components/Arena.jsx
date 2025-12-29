import React, { useEffect, useCallback, useRef } from "react";
import Avatar from "./Avatar.jsx";

export default function Arena({
  players,
  playerId,
  onMove,
  sendArenaSize,
  cellSize,
}) {
  const arenaRef = useRef();
  const resizeTimeoutRef = useRef();

  // Handle keyboard movement
  const handleKeyDown = useCallback(
    (e) => {
      if (!playerId) return;
      const keyMap = {
        ArrowUp: "up",
        ArrowDown: "down",
        ArrowLeft: "left",
        ArrowRight: "right",
      };
      const dir = keyMap[e.key];
      if (dir) {
        e.preventDefault();
        onMove(dir);
      }
    },
    [onMove, playerId]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // Emit arena size on mount and window resize
  useEffect(() => {
    const updateSize = () => {
      if (!arenaRef.current || !sendArenaSize) return;
      const { offsetWidth, offsetHeight } = arenaRef.current;
      sendArenaSize({
        width: Math.floor(offsetWidth / cellSize),
        height: Math.floor(offsetHeight / cellSize),
      });
    };

    const throttledResize = () => {
      if (resizeTimeoutRef.current) return;
      resizeTimeoutRef.current = setTimeout(() => {
        updateSize();
        resizeTimeoutRef.current = null;
      }, 100);
    };

    window.addEventListener("resize", throttledResize);
    updateSize(); // initial emit

    return () => {
      window.removeEventListener("resize", throttledResize);
      if (resizeTimeoutRef.current) clearTimeout(resizeTimeoutRef.current);
    };
  }, [sendArenaSize, cellSize]);

  return (
    <div
      ref={arenaRef}
      style={{
        flex: 1,
        background: "#f0f0f0",
        position: "relative",
      }}
    >
      {Object.values(players).map((p) => (
        <Avatar key={p.id} player={p} isSelf={p.id === playerId} />
      ))}
    </div>
  );
}
