import React, { useState } from "react";

export default function Counterapp() {
  const [count, setCount] = useState(0);

  function increment() {
    if (count >= 10) {
      return;
    } else {
      setCount(count + 1);
    }
  }
  function decrement() {
    if (count === 0) {
      return;
    } else {
      setCount(count - 1);
    }
  }

  return (
    <div>
      <button onClick={() => increment()}>+</button>
      <span>{count}</span>
      <button onClick={() => decrement()}>-</button>
      <p>even and odd</p>
    </div>
  );
}
