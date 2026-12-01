"use client";

import { useEffect, useState } from "react";

export function scoreBand(score: number) {
  if (score >= 70) return { label: "Strong match", color: "#10b981" };
  if (score >= 45) return { label: "Moderate match", color: "#f59e0b" };
  return { label: "Needs work", color: "#f43f5e" };
}

export default function ScoreRing({ score }: { score: number }) {
  const [shown, setShown] = useState(0);

  // Start at 0, then move to the real score so the CSS transition animates it.
  useEffect(() => {
    const timer = setTimeout(() => setShown(score), 50);
    return () => clearTimeout(timer);
  }, [score]);

  const size = 168;
  const stroke = 12;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const band = scoreBand(score);

  return (
    <div className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#e2e8f0" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={band.color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - (circumference * shown) / 100}
          style={{ transition: "stroke-dashoffset 1s ease-out" }}
        />
      </svg>
      <div className="absolute text-center">
        <div className="text-4xl font-semibold tracking-tight">
          {score}
          <span className="text-lg text-subtle">%</span>
        </div>
        <div className="text-xs font-medium" style={{ color: band.color }}>
          {band.label}
        </div>
      </div>
    </div>
  );
}