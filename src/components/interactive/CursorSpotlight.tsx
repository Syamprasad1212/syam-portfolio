"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";

export function CursorSpotlight() {
  const { theme } = useTheme();
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      setPos({ x: e.clientX, y: e.clientY });
    };

    const onLeave = () => setPos(null);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!pos) return null;

  const gradient =
    theme === "dark"
      ? `radial-gradient(560px circle at ${pos.x}px ${pos.y}px, rgba(52, 211, 153, 0.085), transparent 68%)`
      : `radial-gradient(540px circle at ${pos.x}px ${pos.y}px, rgba(16, 185, 129, 0.075), transparent 68%)`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 hidden lg:block transition-opacity duration-300"
      style={{ background: gradient }}
    />
  );
}
