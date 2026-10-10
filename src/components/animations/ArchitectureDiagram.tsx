"use client";

import React, { useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";

interface ArchitectureDiagramProps {
  accentFrom?: string;
  accentTo?: string;
  className?: string;
}

const NODES = [
  { id: "root", x: 40, y: 100 },
  { id: "a", x: 130, y: 50 },
  { id: "b", x: 130, y: 150 },
  { id: "c", x: 230, y: 25 },
  { id: "d", x: 230, y: 80 },
  { id: "e", x: 230, y: 170 },
];

const EDGES: [string, string][] = [
  ["root", "a"],
  ["root", "b"],
  ["a", "c"],
  ["a", "d"],
  ["b", "e"],
];

function nodeById(id: string) {
  return NODES.find((n) => n.id === id)!;
}

export default function ArchitectureDiagram({
  accentFrom = "#34d399",
  accentTo = "#2dd4bf",
  className = "",
}: ArchitectureDiagramProps) {
  const ref = useRef<SVGSVGElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const gradientId = "arch-line-" + accentFrom.replace("#", "");

  const edgeVariants: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (i: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: { duration: 0.7, delay: 0.15 * i, ease: [0.16, 1, 0.3, 1] as const },
    }),
  };

  const nodeVariants: Variants = {
    hidden: { opacity: 0, scale: 0 },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4, delay: 0.15 * i + 0.2, ease: [0.16, 1, 0.3, 1] as const },
    }),
  };

  const pulseStart = nodeById("root");
  const pulseMid = nodeById("a");
  const pulseEnd = nodeById("c");

  return (
    <svg ref={ref} viewBox="0 0 280 200" className={`w-full h-full ${className}`} aria-hidden>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={accentFrom} />
          <stop offset="100%" stopColor={accentTo} />
        </linearGradient>
      </defs>

      {EDGES.map(([from, to], i) => {
        const a = nodeById(from);
        const b = nodeById(to);
        return (
          <motion.line
            key={`${from}-${to}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={`url(#${gradientId})`}
            strokeWidth={1.5}
            strokeLinecap="round"
            custom={i}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={edgeVariants}
          />
        );
      })}

      {NODES.map((n, i) => (
        <motion.circle
          key={n.id}
          cx={n.x}
          cy={n.y}
          r={n.id === "root" ? 6 : 4.5}
          fill="#0a0a0a"
          stroke={`url(#${gradientId})`}
          strokeWidth={1.5}
          custom={i}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={nodeVariants}
        />
      ))}

      {/* Gentle traveling pulse tracing one commit path, evoking the timeline-scrub feature */}
      <motion.circle
        r={3}
        fill={accentTo}
        initial={{ opacity: 0 }}
        animate={
          isInView
            ? {
                opacity: [0, 1, 1, 0],
                cx: [pulseStart.x, pulseMid.x, pulseEnd.x, pulseEnd.x],
                cy: [pulseStart.y, pulseMid.y, pulseEnd.y, pulseEnd.y],
              }
            : { opacity: 0 }
        }
        transition={{
          duration: 3.5,
          repeat: Infinity,
          repeatDelay: 1,
          ease: "easeInOut",
          delay: 1.3,
        }}
      />
    </svg>
  );
}
