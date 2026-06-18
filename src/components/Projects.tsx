"use client";

import React, { useState, useEffect } from "react";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "./Icons";
import { portfolioData } from "../data/portfolio";
import { motion, Variants, useMotionValue, useTransform, useSpring } from "framer-motion";
import Image from "next/image";
import SplitText from "./animations/SplitText";

// 3D cursor-guided tilt component with background glow effect
function ProjectMockup({
  children,
  colors,
}: {
  children: React.ReactNode;
  colors: { border: string; shadow: string; glow: string; textGlow: string; domain: string };
}) {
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

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Map mouse coordinates from [-0.5, 0.5] range to [-6, 6] degree rotation limits
  const rotateX = useTransform(y, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-6, 6]);

  const springConfig = { stiffness: 150, damping: 20 };
  const springRotateX = useSpring(rotateX, springConfig);
  const springRotateY = useSpring(rotateY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== "undefined" && window.matchMedia && !window.matchMedia("(hover: hover)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformStyle: "preserve-3d",
        perspective: 1000,
        willChange: "transform",
      }}
      whileHover={hasHover ? { y: -6 } : undefined}
      transition={{ duration: 0.3 }}
      className={`relative overflow-hidden rounded-3xl border ${colors.border} bg-neutral-950/40 p-4 shadow-2xl ${colors.shadow} backdrop-blur-md group`}
    >
      {/* Background Glow */}
      <div 
        style={{ transform: "translateZ(-20px)" }} 
        className={`absolute inset-0 -z-10 rounded-3xl ${colors.glow} blur-2xl group-hover:scale-110 transition-transform duration-500`} 
      />
      {children}
    </motion.div>
  );
}

export default function Projects() {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const projectVariants: Variants = {
    hidden: { y: 24, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  // Helper to get custom mock colors for each project browser card
  const getProjectColors = (title: string) => {
    const t = title.toLowerCase();
    if (t.includes("docintel")) {
      return {
        border: "border-indigo-500/20",
        shadow: "shadow-indigo-500/5",
        glow: "bg-indigo-500/5",
        textGlow: "from-indigo-400 to-cyan-400",
        domain: "docintel.smaran.dev",
      };
    }
    if (t.includes("agentos")) {
      return {
        border: "border-purple-500/20",
        shadow: "shadow-purple-500/5",
        glow: "bg-purple-500/5",
        textGlow: "from-purple-400 to-fuchsia-400",
        domain: "agentos.smaran.dev",
      };
    }
    return {
      border: "border-cyan-500/20",
      shadow: "shadow-cyan-500/5",
      glow: "bg-cyan-500/5",
      textGlow: "from-cyan-400 to-teal-400",
      domain: "veridocs.smaran.dev",
    };
  };

  return (
    <section id="projects" className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-neutral-900/60">
      <div className="space-y-20">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl space-y-2"
        >
          <span className="text-xs font-semibold tracking-wider text-violet-400 uppercase">
            03 / Showcase
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            <SplitText type="word" text="Stuff I Built" />
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
            A deep dive into some of the complex, full-stack AI workloads and multi-agent platforms I have shipped.
          </p>
        </motion.div>

        {/* Projects Rows Stack */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-32"
        >
          {portfolioData.projects.map((project, idx) => {
            const isEven = idx % 2 === 0;
            const colors = getProjectColors(project.title);

            return (
              <motion.div
                key={idx}
                variants={projectVariants}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
              >
                {/* 1. Browser Mockup Card - Left on even, right on odd */}
                <div
                  className={`lg:col-span-7 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <ProjectMockup colors={colors}>
                    {/* macOS Style Window Mockup */}
                    <div className="rounded-2xl overflow-hidden border border-neutral-900 bg-neutral-950 flex flex-col shadow-inner">
                      {/* Window Header */}
                      <div className="bg-neutral-900/60 px-4 py-3 border-b border-neutral-950 flex items-center justify-between">
                        {/* OS buttons */}
                        <div className="flex items-center gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                          <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                        </div>
                        {/* Domain bar */}
                        <div className="bg-neutral-950/80 border border-neutral-900 rounded-md px-6 py-1 text-[9px] font-mono text-neutral-500 w-full max-w-xs text-center select-none truncate">
                          {colors.domain}
                        </div>
                        <div className="w-12" /> {/* spacer */}
                      </div>

                      {/* Viewport Content: Real Project Screenshot */}
                      <div className="h-60 sm:h-80 relative overflow-hidden bg-neutral-950">
                        <Image
                          src={
                            project.title.toLowerCase().includes("docintel")
                              ? "/docintel-screenshot.png"
                              : project.title.toLowerCase().includes("agentos")
                              ? "/agentos-screenshot.png"
                              : "/veridocs-screenshot.png"
                          }
                          alt={`${project.title} Interface Screenshot`}
                          fill
                          sizes="(max-w-768px) 100vw, 50vw"
                          className="object-cover object-top filter contrast-[1.02] brightness-90 group-hover:brightness-100 group-hover:scale-[1.02] transition-all duration-500"
                        />
                      </div>
                    </div>
                  </ProjectMockup>
                </div>

                {/* 2. Details Column - Right on even, left on odd */}
                <div
                  className={`lg:col-span-5 space-y-6 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  {/* Left colored accent bar on title */}
                  <div className="border-l-2 border-violet-500 pl-4 space-y-2">
                    <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                      {project.title}
                    </h3>
                    <p className="text-sm sm:text-base text-neutral-300 leading-relaxed pt-1">
                      {project.description}
                    </p>
                  </div>

                  {/* Bullet points using '+' instead of dots */}
                  <ul className="space-y-3 pl-1">
                    {project.features.map((feature, fIdx) => (
                      <li
                        key={fIdx}
                        className="text-xs sm:text-sm text-neutral-300 flex items-start gap-2.5"
                      >
                        <span className="text-violet-400 font-semibold mt-0.5 shrink-0 select-none">
                          +
                        </span>
                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack badges with border pill style */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map((tag, tIdx) => (
                      <motion.span
                        key={tIdx}
                        whileHover={{ scale: 1.05 }}
                        className="inline-flex items-center px-3 py-1.5 bg-neutral-900/60 border border-neutral-800/80 rounded-xl text-xs text-neutral-300 font-semibold hover:border-neutral-700 transition-colors cursor-default select-none"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>

                  {/* Action Link buttons: Live Demo, GitHub */}
                  <div className="flex flex-wrap items-center gap-3 pt-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white transition-all shadow-md shadow-violet-500/10 cursor-pointer"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live Demo
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-full bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-neutral-300 hover:text-white transition-all cursor-pointer"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
