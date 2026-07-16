"use client";

import React, { useEffect, useState } from "react";
import Countdown from "react-countdown";

interface OrderCountdownProps {
  createdAt: string | Date;
  estimatedMinutes: number;
}

export const OrderCountdown: React.FC<OrderCountdownProps> = ({
  createdAt,
  estimatedMinutes,
}) => {
  const [targetDate, setTargetDate] = useState<Date | null>(null);

  useEffect(() => {
    const createdTime = new Date(createdAt).getTime();
    const durationMs = estimatedMinutes * 60 * 1000;
    setTargetDate(new Date(createdTime + durationMs));
  }, [createdAt, estimatedMinutes]);

  if (!targetDate) {
    return <span className="text-gray-400 text-sm">Estimating...</span>;
  }

  const renderer = ({
    minutes,
    seconds,
    completed,
  }: {
    minutes: number;
    seconds: number;
    completed: boolean;
  }) => {
    if (completed) {
      return (
        <span className="text-green-500 font-bold animate-pulse text-sm">
          Should have arrived!
        </span>
      );
    }
    const formattedMinutes = String(minutes).padStart(2, "0");
    const formattedSeconds = String(seconds).padStart(2, "0");
    return (
      <span className="font-mono font-bold text-red-500 text-base">
        {formattedMinutes}:{formattedSeconds}
      </span>
    );
  };

  return <Countdown date={targetDate} renderer={renderer} />;
};

export default OrderCountdown;
