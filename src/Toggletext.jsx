import React, { useState } from "react";

export default function Toggletext() {
  const [showText, setShowText] = useState(true);
  return (
    <div>
      <div>
        {showText && <h1>Hello World</h1>}
        <button onClick={() => setShowText((prev) => !prev)}>
          {showText ? "hide" : "show"}
        </button>
      </div>
    </div>
  );
}
