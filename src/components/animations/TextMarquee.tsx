"use client";

import React from "react";

interface TextMarqueeProps {
  items: string[];
  speed?: number; // seconds per full loop
  className?: string;
}

export default function TextMarquee({ items, speed = 24, className = "" }: TextMarqueeProps) {
  const renderSet = (keyPrefix: string) => (
    <span className="flex items-center shrink-0">
      {items.map((item, i) => (
        <span key={`${keyPrefix}-${i}`} className="flex items-center gap-6 sm:gap-10 pr-6 sm:pr-10">
          <span
            className={
              i % 2 === 1
                ? "bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent"
                : "text-neutral-100 light:text-neutral-900"
            }
          >
            {item}
          </span>
          <span className="text-violet-500/50" aria-hidden>
            •
          </span>
        </span>
      ))}
    </span>
  );

  return (
    <div
      className={`marquee-pause relative w-full overflow-hidden border-y border-neutral-900/60 light:border-neutral-200 bg-neutral-950/40 light:bg-white/60 py-6 sm:py-8 ${className}`}
    >
      <div
        className="animate-marquee flex whitespace-nowrap text-3xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight"
        style={{ animationDuration: `${speed}s` }}
      >
        {renderSet("a")}
        {renderSet("b")}
      </div>
    </div>
  );
}
