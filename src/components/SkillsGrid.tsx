"use client";

import React, { useState, useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";

const easeExpo = [0.16, 1, 0.3, 1] as const;

interface Skill {
  name: string;
  shortName?: string;
  category: "ai" | "web" | "cloud" | "lang";
  weight: 1 | 2 | 3;
}

const skills: Skill[] = [
  // Agentic AI & LLMs (ai)
  { name: "LangGraph / LangChain", category: "ai", weight: 3 },
  { name: "Retrieval-Augmented Generation (RAG)", shortName: "RAG", category: "ai", weight: 3 },
  { name: "Multi-Agent Systems", category: "ai", weight: 2 },
  { name: "Vector Databases (Qdrant, ChromaDB)", shortName: "Vector Databases", category: "ai", weight: 2 },
  { name: "Semantic Search & BM25", shortName: "Semantic Search", category: "ai", weight: 2 },
  { name: "Function Calling / Tool Use", shortName: "Tool Use & Functions", category: "ai", weight: 2 },
  { name: "PyTorch", category: "ai", weight: 2 },
  { name: "Prompt Engineering", category: "ai", weight: 2 },

  // Web & API Architecture (web)
  { name: "FastAPI", category: "web", weight: 3 },
  { name: "Next.js (App Router)", shortName: "Next.js", category: "web", weight: 2 },
  { name: "React.js", category: "web", weight: 2 },
  { name: "Express.js", category: "web", weight: 2 },
  { name: "Tailwind CSS & Shadcn UI", shortName: "Tailwind CSS", category: "web", weight: 2 },
  { name: "Node.js", category: "web", weight: 2 },
  { name: "RESTful APIs", category: "web", weight: 2 },

  // Core Languages (lang)
  { name: "Python (Core & AI)", shortName: "Python", category: "lang", weight: 3 },
  { name: "TypeScript", category: "lang", weight: 2 },
  { name: "JavaScript (ES6+)", shortName: "JavaScript", category: "lang", weight: 2 },
  { name: "SQL (PostgreSQL/NoSQL)", shortName: "SQL", category: "lang", weight: 1 },
  { name: "Java", category: "lang", weight: 1 },
  { name: "Bash & Shell Scripting", shortName: "Bash & Shell", category: "lang", weight: 1 },
  { name: "HTML5 & CSS3", shortName: "HTML5 & CSS3", category: "lang", weight: 1 },

  // Cloud & Infrastructure (cloud)
  { name: "Google Cloud Platform (GCP)", shortName: "GCP", category: "cloud", weight: 2 },
  { name: "Vertex AI / Model Registry", shortName: "Vertex AI", category: "cloud", weight: 2 },
  { name: "Gemini API", category: "cloud", weight: 2 },
  { name: "Docker Containerization", shortName: "Docker", category: "cloud", weight: 2 },
  { name: "Git & GitHub CI/CD Actions", shortName: "Git & GitHub", category: "cloud", weight: 2 },
  { name: "PostgreSQL & pgvector", shortName: "PostgreSQL", category: "cloud", weight: 2 },
  { name: "MongoDB", category: "cloud", weight: 1 },
  { name: "Vercel Serverless", shortName: "Vercel", category: "cloud", weight: 2 },
  { name: "Railway", category: "cloud", weight: 1 }
];

const FILTER_CATEGORIES = [
  { key: "all", label: "All" },
  { key: "ai", label: "Agentic AI" },
  { key: "web", label: "Web & API" },
  { key: "cloud", label: "Cloud" },
  { key: "lang", label: "Languages" },
] as const;

const weightToScale = (weight: number): number => {
  if (weight === 3) return 1.08;
  if (weight === 2) return 1.0;
  return 0.92;
};

const getPillStyles = (weight: number) => {
  switch (weight) {
    case 3:
      return {
        style: {
          border: "1px solid rgba(167, 139, 250, 0.5)", // Soft purple border
          background: "rgba(167, 139, 250, 0.08)", // Soft purple glow background
          color: "var(--tier1-text)",
        },
        className: "text-xs sm:text-sm font-semibold px-3 py-1.5 sm:py-2.5 sm:px-5", // 12px text on mobile, 14px on desktop
      };
    case 2:
      return {
        style: {
          border: "0.5px solid var(--card-border)", // Tertiary border token
          background: "var(--card-bg)", // Secondary card bg token
          color: "var(--tier2-text)",
        },
        className: "text-[12px] sm:text-[13px] font-medium px-3 py-1.5 sm:px-4.5", // 12px text on mobile, 13px on desktop
      };
    case 1:
    default:
      return {
        style: {
          border: "0.5px solid var(--card-border)", // Tertiary border token
          background: "transparent", // Transparent background
          opacity: 0.85, // Reduced opacity
          color: "var(--tier3-text)",
        },
        className: "text-[11px] sm:text-xs font-normal px-2.5 py-1.5 sm:px-4", // 11px text on mobile, 12px on desktop
      };
  }
};

export default function SkillsGrid() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const sectionVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.06,
      },
    },
  };

  const chipsContainerVariants: Variants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: easeExpo,
        staggerChildren: 0.03,
      },
    },
  };

  const chipVariants: Variants = {
    hidden: { opacity: 0, y: 8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.35,
        ease: easeExpo,
      },
    },
  };

  const gridVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.02,
      },
    },
  };

  const pillVariants: Variants = {
    hidden: { opacity: 0, y: 16, scale: 0.9 },
    visible: (custom: { isMatched: boolean; weight: number }) => {
      const scaleVal = custom.isMatched ? weightToScale(custom.weight) : 0.92;
      return {
        opacity: custom.isMatched ? 1 : 0.15,
        y: 0,
        scale: scaleVal,
        transition: {
          duration: 0.35,
          ease: easeExpo,
        },
      };
    },
  };

  return (
    <motion.div
      ref={containerRef}
      variants={sectionVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="space-y-12 w-full"
    >
      <motion.div
        variants={chipsContainerVariants}
        className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 w-full"
      >
        {FILTER_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.key;
          return (
            <motion.button
              key={cat.key}
              variants={chipVariants}
              onClick={() => setActiveCategory(cat.key)}
              className={`h-10 px-5 text-xs sm:text-sm font-semibold rounded-full flex items-center justify-center transition-all cursor-pointer touch-manipulation select-none ${
                isActive
                  ? "bg-white light:bg-neutral-900 text-neutral-950 light:text-white border-none shadow-md shadow-white/5 light:shadow-black/10"
                  : "bg-[var(--card-bg)] text-[var(--muted)] border-[0.5px] border-[var(--card-border)] hover:text-white light:hover:text-neutral-900 hover:border-neutral-500 light:hover:border-neutral-400"
              }`}
            >
              {cat.label}
            </motion.button>
          );
        })}
      </motion.div>

      <motion.div
        variants={gridVariants}
        className="flex flex-wrap justify-start gap-2 sm:gap-3 w-full"
      >
        {skills.map((skill) => {
          const isMatched = activeCategory === "all" || skill.category === activeCategory;
          const currentScale = isMatched ? weightToScale(skill.weight) : 0.92;
          const { style, className } = getPillStyles(skill.weight);

          return (
            <motion.div
              key={skill.name}
              layout
              custom={{ isMatched, weight: skill.weight }}
              variants={pillVariants}
              whileHover={{ scale: currentScale * 1.05 }}
              transition={{ duration: 0.15 }}
              style={{
                ...style,
                transformStyle: "preserve-3d",
                willChange: "transform, opacity",
              }}
              className={`rounded-full border backdrop-blur-sm transition-colors cursor-default select-none flex items-center justify-center min-h-[36px] ${className}`}
            >
              {skill.shortName ? (
                <>
                  <span className="hidden sm:inline">{skill.name}</span>
                  <span className="inline sm:hidden">{skill.shortName}</span>
                </>
              ) : (
                <span>{skill.name}</span>
              )}
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
