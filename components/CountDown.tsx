"use client";

import React, { useState, useEffect } from "react";
import Countdown from "react-countdown";

const endingDate = new Date("2026-08-15");

const CountDown = () => {
  // Fix hydration mismatch: only render on client side
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Render a placeholder with same dimensions to avoid layout shift
    return (
      <span className="font-bold text-5xl text-yellow-300">
        00:00:00:00
      </span>
    );
  }

  return (
    <Countdown
      className="font-bold text-5xl text-yellow-300"
      date={endingDate}
    />
  );
};

export default CountDown;