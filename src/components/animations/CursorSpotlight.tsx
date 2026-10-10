"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface CursorSpotlightProps {
  className?: string;
  color?: string;
  size?: number;
}

export default function CursorSpotlight({
  className = "",
  color = "rgba(168, 85, 247, 0.16)",
  size = 600,
}: CursorSpotlightProps) {
  const spotRef = useRef<HTMLDivElement>(null);
  const [hasHover, setHasHover] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(hover: hover)");
    const check = () => setHasHover(mediaQuery.matches);
    check();
    mediaQuery.addEventListener("change", check);
    return () => mediaQuery.removeEventListener("change", check);
  }, []);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springConfig = { stiffness: 120, damping: 26, mass: 0.5 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  useEffect(() => {
    if (!hasHover) return;
    const el = spotRef.current?.parentElement;
    if (!el) return;

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      x.set(e.clientX - rect.left);
      y.set(e.clientY - rect.top);
      setActive(true);
    };
    const handleLeave = () => setActive(false);

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [hasHover, x, y]);

  if (!hasHover) return null;

  return (
    <motion.div
      ref={spotRef}
      aria-hidden
      className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-opacity duration-500 ${className}`}
      style={{
        width: size,
        height: size,
        left: springX,
        top: springY,
        background: `radial-gradient(circle, ${color}, transparent 70%)`,
        opacity: active ? 1 : 0,
      }}
    />
  );
}
