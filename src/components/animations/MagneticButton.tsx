"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
}

export default function MagneticButton({ children, className = "" }: MagneticButtonProps) {
  const buttonRef = useRef<HTMLDivElement>(null);

  // Motion values for tracking relative cursor coordinates
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Configure high-frequency spring dynamics for responsive magnetic response
  const springConfig = { stiffness: 150, damping: 15, mass: 0.1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (typeof window !== "undefined" && window.matchMedia && !window.matchMedia("(hover: hover)").matches) return;
    if (!buttonRef.current) return;

    const { clientX, clientY } = e;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();

    // Calculate center coords of the component bounding box
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    // Determine offset distance from the center
    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;

    // Pull by 35%, capped to a max safe drift range of 20px
    const maxDistance = 20;
    const targetX = Math.min(Math.max(distanceX * 0.35, -maxDistance), maxDistance);
    const targetY = Math.min(Math.max(distanceY * 0.35, -maxDistance), maxDistance);

    x.set(targetX);
    y.set(targetY);
  };

  const handleMouseLeave = () => {
    // Reset back to center coordinate coordinates smoothly
    x.set(0);
    y.set(0);
  };

  const displayClass = /\b(flex|block|grid|inline-flex|inline-block)\b/.test(className) ? "" : "inline-block";

  return (
    <motion.div
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={`${displayClass} ${className}`}
    >
      {children}
    </motion.div>
  );
}
