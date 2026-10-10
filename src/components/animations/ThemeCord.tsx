"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, animate } from "framer-motion";
import { useTheme } from "../ThemeProvider";

const MAX_DRAG = 110;
const TRIGGER_THRESHOLD = MAX_DRAG * 0.5;

export default function ThemeCord() {
  const { toggleTheme } = useTheme();
  const y = useMotionValue(0);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    const seen = window.localStorage.getItem("cordHintSeen");
    if (!seen) {
      const timer = setTimeout(() => setShowHint(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const dismissHint = () => {
    if (!window.localStorage.getItem("cordHintSeen")) {
      window.localStorage.setItem("cordHintSeen", "1");
    }
    setShowHint(false);
  };

  const handleDragEnd = () => {
    dismissHint();
    if (y.get() > TRIGGER_THRESHOLD) {
      toggleTheme();
    }
    animate(y, 0, { type: "spring", stiffness: 300, damping: 18 });
  };

  return (
    // Lives in the header's 72px right gutter (knob spans 24-40px from the edge),
    // leaving 32px to the Resume button. Phones use the header icon toggle instead.
    <div className="hidden sm:flex fixed top-0 right-6 z-[70] flex-col items-center pointer-events-none">
      {/* Hint label */}
      {showHint && (
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0 }}
          className="absolute top-16 right-8 text-xs italic text-neutral-400 light:text-neutral-500 whitespace-nowrap rotate-[-6deg] select-none"
        >
          pull the cord ↴
        </motion.div>
      )}

      {/* Static cord line */}
      <div className="w-px h-10 bg-neutral-700 light:bg-neutral-300" />

      {/* Draggable bead */}
      <motion.div
        drag="y"
        dragConstraints={{ top: 0, bottom: MAX_DRAG }}
        dragElastic={0.15}
        dragMomentum={false}
        style={{ y }}
        onDragStart={dismissHint}
        onDragEnd={handleDragEnd}
        whileDrag={{ scale: 1.15 }}
        className="pointer-events-auto w-4 h-4 rounded-full bg-neutral-200 light:bg-neutral-800 border border-neutral-500 light:border-neutral-400 shadow-lg cursor-grab active:cursor-grabbing touch-none"
        aria-label="Drag to toggle light/dark theme"
        role="button"
      />
    </div>
  );
}
