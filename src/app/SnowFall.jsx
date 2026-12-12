"use client";

import { useEffect, useState } from "react";
import Snowfall from "react-snowfall";

export default function SnowfallEffect() {
  // 0 until mounted, so nothing renders on the server
  const [count, setCount] = useState(0);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const small = window.matchMedia("(max-width: 640px)");

    // Fewer flakes on phones, none for visitors who turn motion off
    const update = () => setCount(motion.matches ? 0 : small.matches ? 50 : 130);

    update();
    motion.addEventListener("change", update);
    small.addEventListener("change", update);
    return () => {
      motion.removeEventListener("change", update);
      small.removeEventListener("change", update);
    };
  }, []);

  if (!count) return null;

  return (
    <Snowfall
      snowflakeCount={count}
      // Blue-grey tint so flakes stay visible on white sections
      color="#a9c9ee"
      radius={[1, 3.5]}
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 9999,
        pointerEvents: "none",
      }}
    />
  );
}
