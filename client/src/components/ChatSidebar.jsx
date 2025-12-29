import React, { useState, useEffect, useRef } from "react";

export default function ChatSidebar({ chatLog, onSend, playerId }) {
  const [message, setMessage] = useState("");
  const messagesEndRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    onSend(message.trim());
    setMessage("");
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatLog]);

  return (
    <div
      style={{
        position: "absolute",
        top: "20px",
        left: "20px",
        width: "300px",
        height: "400px",
        background: "rgba(255, 255, 255, 0.9)",
        borderRadius: "16px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <div style={{ flex: 1, overflowY: "auto", padding: "8px" }}>
        {chatLog.map((msg, idx) => (
          <div
            key={idx}
            style={{
              marginBottom: "4px",
              fontWeight: msg.id === playerId ? "bold" : "normal",
              wordBreak: "break-word",
            }}
          >
            {msg.id}: {msg.message}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          borderTop: "1px solid #ccc",
          padding: "4px",
          background: "#fff",
        }}
      >
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{
            flex: 1,
            border: "none",
            padding: "8px",
            borderRadius: "8px",
            outline: "none",
            background: "#f9f9f9",
          }}
          placeholder="Type a message..."
        />
        <button
          type="submit"
          style={{
            padding: "8px 12px",
            marginLeft: "4px",
            border: "none",
            borderRadius: "8px",
            background: "#4f46e5",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Send
        </button>
      </form>
    </div>
  );
}
