"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  angle: number;
  speed: number;
};

type ReactiveParticlesProps = {
  variant?: "light" | "dark";
};

export default function ReactiveParticles({
  variant = "light",
}: ReactiveParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let animationId = 0;
    let particles: Particle[] = [];

    const mouse = { x: -1000, y: -1000 };
    const radius = 190;

    const isReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Colours for light and dark backgrounds
    const greenDot =
      variant === "dark" ? "rgba(80, 220, 150, 0.95)" : "rgba(0, 86, 56, 0.85)";

    const greenLine =
      variant === "dark" ? "rgba(80, 220, 150," : "rgba(0, 86, 56,";

    const goldDot = "rgba(233, 163, 35, 0.95)";

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(Math.floor((width * height) / 4500), 250);

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        angle: Math.random() * Math.PI * 2,
        speed: 0.3 + Math.random() * 0.6,
      }));
    };

    const handlePointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();

      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
    };

    const resetPointer = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((particle, index) => {
        const dx = particle.x - mouse.x;
        const dy = particle.y - mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        // Cursor interaction
        if (distance < radius && distance > 0) {
          const force = (radius - distance) / radius;

          particle.x += (dx / distance) * force * 9;
          particle.y += (dy / distance) * force * 9;
        }

        // Natural movement
        particle.x += Math.cos(particle.angle) * particle.speed;
        particle.y += Math.sin(particle.angle) * particle.speed;

        // Wrap around canvas
        if (particle.x < 0) particle.x = width;
        if (particle.x > width) particle.x = 0;
        if (particle.y < 0) particle.y = height;
        if (particle.y > height) particle.y = 0;

        // Connecting lines
        for (let j = index + 1; j < particles.length; j++) {
          const other = particles[j];

          const lineX = particle.x - other.x;
          const lineY = particle.y - other.y;
          const lineDistance = Math.sqrt(lineX * lineX + lineY * lineY);

          if (lineDistance < 115) {
            const opacity = (1 - lineDistance / 115) * 0.3;

            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(other.x, other.y);

            ctx.strokeStyle = `${greenLine} ${opacity})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }

        // Particle dots
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, 2, 0, Math.PI * 2);

        ctx.fillStyle = index % 5 === 0 ? goldDot : greenDot;

        ctx.fill();
      });

      if (!isReducedMotion) {
        animationId = requestAnimationFrame(draw);
      }
    };

    resize();
    draw();

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointer);
    window.addEventListener("pointerleave", resetPointer);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointer);
      window.removeEventListener("pointerleave", resetPointer);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />
  );
}
