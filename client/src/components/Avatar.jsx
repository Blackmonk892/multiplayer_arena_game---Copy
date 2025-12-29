// client/src/components/Avatar.jsx
import React from "react";
import avatar1 from "../assets/avatar1.png";
import avatar2 from "../assets/avatar2.png";
import avatar3 from "../assets/avatar3.png";

const avatarMap = {
  "avatar1.png": avatar1,
  "avatar2.png": avatar2,
  "avatar3.png": avatar3,
};

export default function Avatar({ player, isSelf }) {
  const size = 40; // px
  return (
    <img
      src={avatarMap[player.avatar]}
      alt="avatar"
      style={{
        position: "absolute",
        left: player.x * size,
        top: player.y * size,
        width: size,
        height: size,
        border: isSelf ? "2px solid blue" : "2px solid transparent",
        borderRadius: "50%",
        boxSizing: "border-box",
      }}
    />
  );
}
