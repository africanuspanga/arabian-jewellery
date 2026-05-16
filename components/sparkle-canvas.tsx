"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
  color: string;
  drift: number;
  phase: number;
}

export function SparkleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const colors = ["#C9A227", "#E8D5A3", "#D4AF37", "#F0D060"];
    const particles: Particle[] = [];

    function createParticle(width: number, height: number): Particle {
      return {
        x: Math.random() * width,
        y: height + Math.random() * 20,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.5 + 0.3,
        speed: Math.random() * 0.5 + 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        drift: (Math.random() - 0.5) * 0.4,
        phase: Math.random() * Math.PI * 2,
      };
    }

    function drawStar(
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      opacity: number,
      color: string
    ) {
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.fillStyle = color;
      ctx.strokeStyle = color;
      ctx.lineWidth = size * 0.6;
      ctx.lineCap = "round";

      // 4-pointed star (cross shape)
      ctx.beginPath();
      ctx.moveTo(x, y - size * 2);
      ctx.lineTo(x, y + size * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(x - size * 2, y);
      ctx.lineTo(x + size * 2, y);
      ctx.stroke();

      // Diagonal lines (shorter)
      ctx.lineWidth = size * 0.3;
      ctx.beginPath();
      ctx.moveTo(x - size * 1.2, y - size * 1.2);
      ctx.lineTo(x + size * 1.2, y + size * 1.2);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(x + size * 1.2, y - size * 1.2);
      ctx.lineTo(x - size * 1.2, y + size * 1.2);
      ctx.stroke();

      ctx.restore();
    }

    let animId: number;
    let width = canvas.offsetWidth;
    let height = canvas.offsetHeight;

    function resize() {
      width = canvas!.offsetWidth;
      height = canvas!.offsetHeight;
      canvas!.width = width;
      canvas!.height = height;
    }

    resize();

    // Seed initial particles at random heights
    for (let i = 0; i < 35; i++) {
      const p = createParticle(width, height);
      p.y = Math.random() * height;
      particles.push(p);
    }

    const tick = performance.now();

    function animate(now: number) {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.y -= p.speed;
        p.x += p.drift + Math.sin((now / 1200) + p.phase) * 0.3;
        p.opacity -= 0.0008;

        if (p.y < -10 || p.opacity <= 0) {
          particles[i] = createParticle(width, height);
          continue;
        }

        drawStar(ctx, p.x, p.y, p.size, Math.max(0, p.opacity), p.color);
      }

      // Maintain count
      while (particles.length < 35) {
        particles.push(createParticle(width, height));
      }

      animId = requestAnimationFrame(animate);
    }

    animId = requestAnimationFrame(animate);

    const observer = new ResizeObserver(() => {
      resize();
    });
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
