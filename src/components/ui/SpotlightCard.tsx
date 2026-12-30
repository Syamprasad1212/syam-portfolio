"use client";

import React, { useState } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

export function SpotlightCard({ children, className = "" }: SpotlightCardProps) {
  const { theme } = useTheme();
  const [hoverState, setHoverState] = useState<{
    x: number;
    y: number;
    rx: number;
    ry: number;
  } | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Subtle 3D tilt (max +/- 3.5 deg) when reduced motion is not preferred
    let rx = 0;
    let ry = 0;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const px = x / rect.width - 0.5;
      const py = y / rect.height - 0.5;
      rx = -py * 4.5;
      ry = px * 4.5;
    }

    setHoverState({ x, y, rx, ry });
  };

  const glowColor =
    theme === "dark"
      ? "rgba(52, 211, 153, 0.12)"
      : "rgba(5, 150, 105, 0.08)";

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoverState(null)}
      style={{
        boxShadow: "var(--card-shadow)",
        transform: hoverState
          ? `perspective(950px) rotateX(${hoverState.rx}deg) rotateY(${hoverState.ry}deg) translateY(-3px)`
          : "perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)",
      }}
      className={`relative overflow-hidden transition-[transform,border-color,box-shadow] duration-200 ease-out hover:border-accent/55 hover:shadow-lg ${
        theme === "dark" ? "hover:shadow-emerald-950/30" : "hover:shadow-emerald-900/10"
      } ${className}`}
    >
      {hoverState && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-200"
          style={{
            background: `radial-gradient(300px circle at ${hoverState.x}px ${hoverState.y}px, ${glowColor}, transparent 72%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
