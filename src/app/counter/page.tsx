"use client";

import { useState } from "react";

export default function CounterPage() {
  const [count, setCount] = useState(0);

  return (
    <div className="container py-5">
      <h1>Counter: {count}</h1>

      <button
        className="btn btn-primary"
        onClick={() => setCount(count + 1)}
      >
        Increase
      </button>
    </div>
  );
}