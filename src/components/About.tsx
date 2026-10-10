"use client";

import React, { useRef, useEffect, useState } from "react";
import { portfolioData } from "../data/portfolio";
import { motion, Variants, useScroll, useTransform, useMotionValue, useInView, animate } from "framer-motion";
import SplitText from "./animations/SplitText";

// High-performance count-up component utilizing direct DOM manipulation via motion.span
function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const match = value.match(/^(\d+)(.*)$/);
  const numberVal = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";

  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, numberVal, {
        duration: 2,
        ease: [0.16, 1, 0.3, 1], // easeExpo
      });
      return () => controls.stop();
    }
  }, [isInView, numberVal, count]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hasHover, setHasHover] = useState(false);
  useEffect(() => {
    if (typeof window !== "undefined") {
      const mediaQuery = window.matchMedia("(hover: hover)");
      const checkHover = () => setHasHover(mediaQuery.matches);
      const timeoutId = setTimeout(checkHover, 0);

      const listener = (e: MediaQueryListEvent) => setHasHover(e.matches);
      mediaQuery.addEventListener("change", listener);

      return () => {
        clearTimeout(timeoutId);
        mediaQuery.removeEventListener("change", listener);
      };
    }
  }, []);

  // Scroll parallax mapping scrollYProgress to vertical translation
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  // 3D card entrance layout configuration
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30, rotateX: 20 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section 
      ref={sectionRef} 
      id="about" 
      className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-neutral-900/60 light:border-neutral-200"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        
        {/* Left Side: Sticky Section Header & Bio */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="space-y-2">
            <span className="text-xs font-semibold tracking-wider text-violet-400 uppercase">
              01 / About Me
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white light:text-neutral-900">
              <SplitText type="word" text="My Journey & Philosophy" />
            </h2>
          </div>
          <p className="text-base sm:text-lg text-neutral-300 light:text-neutral-600 leading-relaxed">
            {portfolioData.aboutText}
          </p>
        </motion.div>

        {/* Right Side: Stats Grid with 3D perspective and parallax */}
        <motion.div
          style={{ y: parallaxY, transformPerspective: 800 }}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="lg:col-span-7 flex flex-col justify-center"
        >
          <div className="grid grid-cols-2 gap-3 sm:gap-6">
            {portfolioData.stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                style={{ transformStyle: "preserve-3d" }}
                whileHover={hasHover ? { y: -6, scale: 1.02, borderColor: "rgba(168, 85, 247, 0.4)", z: 10 } : undefined}
                className="relative overflow-hidden p-4 sm:p-6 lg:p-8 rounded-3xl bg-neutral-900/40 light:bg-white border border-neutral-800/80 light:border-neutral-200 transition-colors duration-300 group cursor-default"
              >
                {/* Background lighting effect */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-violet-500/10 to-cyan-500/0 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />

                <p className="text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white light:text-neutral-900 mb-1.5">
                  <span className="bg-gradient-to-r from-white via-neutral-150 to-neutral-200 light:from-neutral-900 light:via-neutral-800 light:to-neutral-700 bg-clip-text text-transparent">
                    <Counter value={stat.value} />
                  </span>
                </p>
                <p className="text-xs sm:text-sm font-medium text-neutral-400 light:text-neutral-500">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
