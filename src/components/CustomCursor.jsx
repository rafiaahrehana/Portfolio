import React, { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR = "a, button, input, textarea, [role='button']";
const TRAIL_SPAWN_INTERVAL_MS = 45;
const TRAIL_LIFETIME_MS = 650;

/**
 * Multi-layer cursor — a lead dot, two lagging follower dots (different
 * ease speeds for a bit of depth), an outlined ring that expands over
 * interactive elements, and a fading dot trail on movement.
 *
 * Fine-pointer, motion-OK desktop sessions only. Bails out entirely on
 * touch devices and prefers-reduced-motion so it never intercepts taps
 * or fights the OS cursor where it isn't wanted.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef(null);
  const follower1Ref = useRef(null);
  const follower2Ref = useRef(null);
  const ringRef = useRef(null);
  const trailLayerRef = useRef(null);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (canHover && !prefersReducedMotion) setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add("custom-cursor-active");

    const dot = dotRef.current;
    const follower1 = follower1Ref.current;
    const follower2 = follower2Ref.current;
    const ring = ringRef.current;
    const trailLayer = trailLayerRef.current;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX,
      ringY = mouseY;
    let f1X = mouseX,
      f1Y = mouseY;
    let f2X = mouseX,
      f2Y = mouseY;
    let animationId;
    let lastTrailAt = 0;

    const spawnTrailDot = (x, y) => {
      const el = document.createElement("div");
      el.className = "cursor-trail-dot";
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      trailLayer.appendChild(el);
      setTimeout(() => el.remove(), TRAIL_LIFETIME_MS);
    };

    const handleMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;

      const now = performance.now();
      if (now - lastTrailAt > TRAIL_SPAWN_INTERVAL_MS) {
        lastTrailAt = now;
        spawnTrailDot(mouseX, mouseY);
      }
    };

    const handleOver = (e) => {
      if (e.target.closest(INTERACTIVE_SELECTOR)) {
        ring.classList.add("scale-150", "border-teal-200");
      }
    };
    const handleOut = (e) => {
      if (e.target.closest(INTERACTIVE_SELECTOR)) {
        ring.classList.remove("scale-150", "border-teal-200");
      }
    };

    function animate() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate(${ringX}px, ${ringY}px)`;

      f1X += (mouseX - f1X) * 0.28;
      f1Y += (mouseY - f1Y) * 0.28;
      follower1.style.transform = `translate(${f1X}px, ${f1Y}px)`;

      f2X += (mouseX - f2X) * 0.12;
      f2Y += (mouseY - f2Y) * 0.12;
      follower2.style.transform = `translate(${f2X}px, ${f2Y}px)`;

      animationId = requestAnimationFrame(animate);
    }

    window.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseover", handleOver);
    document.addEventListener("mouseout", handleOut);
    animationId = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseout", handleOut);
      cancelAnimationFrame(animationId);
      trailLayer.innerHTML = "";
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true">
      <div ref={trailLayerRef} className="fixed inset-0 pointer-events-none z-[9996]" />
      <div
        ref={follower2Ref}
        className="fixed top-0 left-0 w-3 h-3 -ml-1.5 -mt-1.5 rounded-full bg-teal-500/40 pointer-events-none z-[9997]"
      />
      <div
        ref={follower1Ref}
        className="fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 rounded-full bg-teal-200/80 pointer-events-none z-[9998]"
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 -ml-[3px] -mt-[3px] rounded-full bg-teal-300 pointer-events-none z-[9999]"
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 -ml-4 -mt-4 rounded-full border border-teal-300/60 pointer-events-none z-[9999] transition-[transform,border-color] duration-150 ease-out"
      />
    </div>
  );
}
