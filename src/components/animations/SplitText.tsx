"use client";

import React, { useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";

interface SplitTextProps {
  text: string;
  delay?: number;
  className?: string;
  type?: "char" | "word";
  once?: boolean;
  animateInline?: boolean; // If true, it uses useInView internally. If false, it inherits from parent motion.div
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
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateZ: 0,
      transition: {
        type: "spring" as const,
        stiffness: type === "char" ? 200 : 150,
        damping: type === "char" ? 16 : 14,
      },
    },
  };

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
                  className="inline-block"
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
            className="inline-block"
          >
            {item}
          </motion.span>
          {idx < items.length - 1 && " "}
        </span>
      ))}
    </motion.span>
  );
}
