import React, { useEffect, useRef } from "react";

/**
 * Fixed, full-viewport canvas of small, softly glowing bubbles that drift
 * slowly upward. Sits behind all sections (z-0) and stays in place while
 * the page scrolls, so it reads as one continuous ambient backdrop.
 */
export default function BackgroundBubbles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width, height, particles, animationId;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Density: one bubble per ~9000px^2 of screen, capped for perf.
    const getParticleCount = (w, h) =>
      Math.min(120, Math.max(40, Math.floor((w * h) / 9000)));

    function createParticle(w, h) {
      const radius = Math.random() * 1.8 + 0.6; // 0.6px - 2.4px
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        radius,
        baseOpacity: Math.random() * 0.35 + 0.1, // 0.1 - 0.45
        speedY: Math.random() * 0.12 + 0.03, // slow upward drift
        speedX: (Math.random() - 0.5) * 0.05, // gentle sideways sway
        twinkleSpeed: Math.random() * 0.006 + 0.002,
        twinklePhase: Math.random() * Math.PI * 2,
        glow: radius > 1.6, // only the larger ones get a soft glow
      };
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = Array.from({ length: getParticleCount(width, height) }, () =>
        createParticle(width, height)
      );
    }

    function drawFrame(time) {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.y -= p.speedY;
        p.x += p.speedX;

        // wrap around edges so bubbles loop endlessly
        if (p.y < -10) p.y = height + 10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const twinkle = Math.sin(time * p.twinkleSpeed + p.twinklePhase) * 0.15;
        const opacity = Math.max(0, Math.min(1, p.baseOpacity + twinkle));

        if (p.glow) {
          const gradient = ctx.createRadialGradient(
            p.x, p.y, 0,
            p.x, p.y, p.radius * 4
          );
          gradient.addColorStop(0, `rgba(180, 220, 255, ${opacity * 0.5})`);
          gradient.addColorStop(1, "rgba(180, 220, 255, 0)");
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 4, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 240, 255, ${opacity})`;
        ctx.fill();
      }

      animationId = requestAnimationFrame(drawFrame);
    }

    resize();
    window.addEventListener("resize", resize);

    if (prefersReducedMotion) {
      // Draw a single static frame instead of animating.
      drawFrame(0);
    } else {
      animationId = requestAnimationFrame(drawFrame);
    }

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0 bg-slate-950" />
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
}
