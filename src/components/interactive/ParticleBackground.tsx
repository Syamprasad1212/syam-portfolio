"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";

type ParticleShape = "star4" | "star5" | "square" | "circle";

interface TrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  shape: ParticleShape;
  filled: boolean;
  rotation: number;
  rotationSpeed: number;
  life: number;
  decay: number;
  scaleStart: number;
  colorIndex: number; // 0: emerald, 1: soft white / slate, 2: muted grey
  glow: boolean;
}

function drawStar(
  ctx: CanvasRenderingContext2D,
  points: 4 | 5,
  outerRadius: number,
  innerRadius: number,
  filled: boolean
) {
  ctx.beginPath();
  const step = Math.PI / points;
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    const angle = i * step - Math.PI / 2;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  if (filled) ctx.fill();
  else ctx.stroke();
}

function drawShape(
  ctx: CanvasRenderingContext2D,
  shape: ParticleShape,
  size: number,
  filled: boolean
) {
  switch (shape) {
    case "star4":
      drawStar(ctx, 4, size, size * 0.36, filled);
      break;
    case "star5":
      drawStar(ctx, 5, size, size * 0.44, filled);
      break;
    case "square": {
      const half = size * 0.74;
      ctx.beginPath();
      ctx.rect(-half, -half, half * 2, half * 2);
      if (filled) ctx.fill();
      else ctx.stroke();
      break;
    }
    case "circle": {
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.68, 0, Math.PI * 2);
      if (filled) ctx.fill();
      else ctx.stroke();
      break;
    }
  }
}

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrameId: number | null = null;
    let particles: TrailParticle[] = [];
    let lastPointer: { x: number; y: number; time: number } | null = null;
    let shapeCounter = 0;

    const shapes: ParticleShape[] = ["star4", "star5", "square", "circle"];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const getColor = (colorIndex: number, alpha: number) => {
      const isDark = themeRef.current === "dark";
      if (isDark) {
        if (colorIndex === 0) return `rgba(52, 211, 153, ${alpha})`; // Emerald green
        if (colorIndex === 1) return `rgba(243, 244, 246, ${alpha * 0.9})`; // Soft white
        return `rgba(156, 163, 175, ${alpha * 0.72})`; // Muted grey
      } else {
        if (colorIndex === 0) return `rgba(5, 150, 105, ${alpha * 0.92})`; // Emerald
        if (colorIndex === 1) return `rgba(30, 41, 59, ${alpha * 0.75})`; // Slate
        return `rgba(100, 116, 139, ${alpha * 0.65})`; // Muted grey
      }
    };

    const spawnParticle = (
      x: number,
      y: number,
      vx: number,
      vy: number,
      isBurst: boolean
    ) => {
      const idx = shapeCounter++;
      const shape = shapes[idx % shapes.length];
      const filled =
        shape === "square" ? idx % 2 === 0 : shape === "circle" ? idx % 3 !== 1 : true;

      particles.push({
        x,
        y,
        vx: reducedMotionQuery.matches ? 0 : vx,
        vy: reducedMotionQuery.matches ? 0 : vy,
        size: isBurst ? 2.8 + Math.random() * 2.8 : 2.2 + Math.random() * 2.4,
        shape,
        filled,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: reducedMotionQuery.matches
          ? 0
          : (Math.random() - 0.5) * (isBurst ? 0.08 : 0.045),
        life: 1,
        decay: isBurst ? 0.018 + Math.random() * 0.01 : 0.02 + Math.random() * 0.01,
        scaleStart: isBurst ? 0.92 : 0.9,
        colorIndex: idx % 5 === 0 ? 2 : idx % 2 === 0 ? 0 : 1,
        glow: idx % 2 === 0,
      });

      // Cap active trail particles for consistent 60fps performance
      if (particles.length > 140) {
        particles = particles.slice(particles.length - 140);
      }
    };

    const startLoop = () => {
      if (animationFrameId !== null) return;
      animationFrameId = requestAnimationFrame(render);
    };

    const render = () => {
      if (document.hidden) {
        particles = [];
        ctx.clearRect(0, 0, width, height);
        animationFrameId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      if (particles.length === 0) {
        animationFrameId = null;
        return;
      }

      const next: TrailParticle[] = [];

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.94;
        p.vy *= 0.94;
        p.rotation += p.rotationSpeed;
        p.life -= p.decay;

        if (p.life > 0.02) {
          const alpha = Math.pow(p.life, 1.15) * 0.85;
          const scale = p.scaleStart + (1 - p.life) * 0.3;
          const color = getColor(p.colorIndex, alpha);

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.scale(scale, scale);

          if (p.glow) {
            ctx.shadowColor =
              p.colorIndex === 0
                ? themeRef.current === "dark"
                  ? "rgba(52, 211, 153, 0.55)"
                  : "rgba(5, 150, 105, 0.35)"
                : "rgba(243, 244, 246, 0.35)";
            ctx.shadowBlur = 8;
          }

          ctx.fillStyle = color;
          ctx.strokeStyle = color;
          ctx.lineWidth = 1.2;
          drawShape(ctx, p.shape, p.size, p.filled);
          ctx.restore();

          next.push(p);
        }
      }

      particles = next;

      if (particles.length > 0) {
        animationFrameId = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, width, height);
        animationFrameId = null;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        return;
      }

      const now = performance.now();
      let speed = 0;
      let moveDx = 0;
      let moveDy = 0;

      if (lastPointer) {
        const dt = Math.max(now - lastPointer.time, 8);
        moveDx = e.clientX - lastPointer.x;
        moveDy = e.clientY - lastPointer.y;
        speed = Math.hypot(moveDx, moveDy) / dt; // px per ms
      }

      lastPointer = { x: e.clientX, y: e.clientY, time: now };

      // Ignore tiny jitter
      if (Math.hypot(moveDx, moveDy) < 3) return;

      // Minimal trail: only 1-2 small shapes very close to cursor
      const spawnCount = speed > 1.1 ? 2 : 1;

      for (let i = 0; i < spawnCount; i++) {
        const spread = 4;
        const offsetX = (Math.random() - 0.5) * spread * 2;
        const offsetY = (Math.random() - 0.5) * spread * 2;
        // Slight trailing velocity following cursor direction
        const vx = moveDx * 0.075 + (Math.random() - 0.5) * 0.25;
        const vy = moveDy * 0.075 + (Math.random() - 0.5) * 0.25;

        spawnParticle(e.clientX + offsetX, e.clientY + offsetY, vx, vy, false);
      }

      startLoop();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        return;
      }

      const burstCount = 8;
      for (let i = 0; i < burstCount; i++) {
        const angle = (Math.PI * 2 * i) / burstCount + (Math.random() - 0.5) * 0.3;
        const velocity = 1.2 + Math.random() * 1.6;
        spawnParticle(
          e.clientX,
          e.clientY,
          Math.cos(angle) * velocity,
          Math.sin(angle) * velocity,
          true
        );
      }

      startLoop();
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    return () => {
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
