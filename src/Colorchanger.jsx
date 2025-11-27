import React, { useState } from "react";
let colors = ["orange", "pink", "purple", "brown", "red"];

export default function Colorchanger() {
  const [Color, setColor] = useState("green");
  return (
    <div>
      <div
        style={{
          width: 300,
          height: 150,
          backgroundColor: Color,
        }}
      ></div>
      <button
        onClick={() =>
          setColor(colors[Math.floor(Math.random() * colors.length)])
        }
      >
        ChangeColor
      </button>
    </div>
  );
}
