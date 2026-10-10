"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, Variants } from "framer-motion";

interface SplitTextProps {
  text: string;
  delay?: number;
  className?: string;
  type?: "char" | "word";
  once?: boolean;
  animateInline?: boolean; // If true, it uses useInView internally. If false, it inherits from parent motion.div
}

function useHasHover() {
  const [hasHover, setHasHover] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(hover: hover)");
    const check = () => setHasHover(mediaQuery.matches);
    check();
    mediaQuery.addEventListener("change", check);
    return () => mediaQuery.removeEventListener("change", check);
  }, []);
  return hasHover;
}

export default function SplitText({
  text,
  delay = 0,
  className = "",
  type = "char",
  once = true,
  animateInline = true,
}: SplitTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once, margin: "-100px" });
  const hasHover = useHasHover();

  const parentVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: type === "char" ? 0.025 : 0.08,
        delayChildren: delay,
      },
    },
  };

  const childVariants: Variants = {
    hidden: {
      opacity: 0,
      y: type === "char" ? 28 : 20,
      rotateZ: type === "char" ? 6 : 0,
      filter: "blur(6px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateZ: 0,
      filter: "blur(0px)",
      // A lingering filter makes some Chromium builds stop painting text under a
      // parent's background-clip:text gradient, so drop it once the reveal ends.
      transitionEnd: { filter: "none" },
      transition: {
        type: "spring" as const,
        stiffness: type === "char" ? 200 : 150,
        damping: type === "char" ? 16 : 14,
      },
    },
  };

  // Playful per-letter/word lift on hover — only on hover-capable devices so
  // it never gets in the way of touch scrolling.
  const hoverProps = hasHover
    ? {
        whileHover: {
          y: type === "char" ? -6 : -3,
          scale: type === "char" ? 1.15 : 1.04,
          color: "#c4b5fd",
          transition: { type: "spring" as const, stiffness: 400, damping: 12 },
        },
      }
    : {};

  if (type === "char") {
    const words = text.split(" ");
    return (
      <motion.span
        ref={containerRef}
        variants={parentVariants}
        initial={animateInline ? "hidden" : undefined}
        animate={animateInline ? (isInView ? "visible" : "hidden") : undefined}
        className={`inline-block ${className}`}
      >
        {words.map((word, wIdx) => (
          <React.Fragment key={wIdx}>
            <span className="inline-block whitespace-nowrap">
              {Array.from(word).map((char, cIdx) => (
                <motion.span
                  key={cIdx}
                  variants={childVariants}
                  className="inline-block cursor-default"
                  {...hoverProps}
                >
                  {char}
                </motion.span>
              ))}
            </span>
            {wIdx < words.length - 1 && " "}
          </React.Fragment>
        ))}
      </motion.span>
    );
  }

  const items = text.split(" ");

  return (
    <motion.span
      ref={containerRef}
      variants={parentVariants}
      initial={animateInline ? "hidden" : undefined}
      animate={animateInline ? (isInView ? "visible" : "hidden") : undefined}
      className={`inline-block ${className}`}
    >
      {items.map((item, idx) => (
        <span
          key={idx}
          className="inline-block whitespace-pre"
        >
          <motion.span
            variants={childVariants}
            className="inline-block cursor-default"
            {...hoverProps}
          >
            {item}
          </motion.span>
          {idx < items.length - 1 && " "}
        </span>
      ))}
    </motion.span>
  );
}
