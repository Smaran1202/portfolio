"use client";

import React, { useRef, useState } from "react";
import { ArrowRight, Mail, Download, Sparkles } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { portfolioData } from "../data/portfolio";
import { motion, useScroll, useTransform } from "framer-motion";
import SplitText from "./animations/SplitText";
import MagneticButton from "./animations/MagneticButton";
import CursorSpotlight from "./animations/CursorSpotlight";
import { useChat } from "./ChatProvider";

const easeExpo = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { sendMessage, setIsOpen } = useChat();
  const [heroQuery, setHeroQuery] = useState("");

  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroQuery.trim()) return;
    sendMessage(heroQuery);
    setIsOpen(true);
    setHeroQuery("");
  };

  // Hook up GPU-driven scroll scrollYProgress tracking for parallax background
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const backgroundOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Master staggering parent variants object
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const badgeVariants = {
    hidden: { y: 15, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: easeExpo },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.025,
        delayChildren: 0.15,
      },
    },
  };

  const subtitleVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: easeExpo, delay: 0.55 },
    },
  };

  const taglineVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: easeExpo, delay: 0.60 },
    },
  };

  const askVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: easeExpo, delay: 0.62 },
    },
  };

  const ctaVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: easeExpo, delay: 0.65 },
    },
  };

  const buildingVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: easeExpo, delay: 0.75 },
    },
  };

  const socialVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: easeExpo, delay: 0.85 },
    },
  };

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-[100dvh] flex flex-col justify-center items-center px-5 pt-24 pb-12 sm:px-6 sm:pt-28 sm:pb-14 md:px-12 overflow-hidden"
    >
      {/* Cursor-reactive spotlight */}
      <CursorSpotlight color="rgba(168, 85, 247, 0.42)" size={760} />

      {/* Background gradients for premium feel with GPU parallax */}
      <motion.div
        style={{ y: backgroundY, opacity: backgroundOpacity, willChange: "transform, opacity" }}
        className="absolute inset-0 -z-10 overflow-hidden pointer-events-none"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,var(--primary-glow),transparent_50%)]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-[60px] sm:blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-violet-500/5 rounded-full blur-[60px] sm:blur-[120px]" />
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-6xl text-center flex flex-col items-center gap-4 sm:gap-5"
      >
        {/* Status Badge */}
        <motion.div
          variants={badgeVariants}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 light:bg-white border border-neutral-800 light:border-neutral-200 text-xs font-medium text-neutral-300 light:text-neutral-600"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Available for new opportunities
        </motion.div>

        {/* Name and Role */}
        <div className="space-y-2 sm:space-y-3">
          <motion.h1
            variants={titleVariants}
            className="text-[clamp(2.25rem,8vw,5.5rem)] font-bold tracking-tight text-white light:text-neutral-900 leading-[1.05] text-center text-balance"
          >
            Hi, I&apos;m{" "}
            <SplitText
              text={portfolioData.name}
              type="char"
              animateInline={false} // Inherited from parent titleVariants
              className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 light:from-violet-600 light:via-fuchsia-600 light:to-sky-600 bg-clip-text text-transparent"
            />
          </motion.h1>
          <motion.p
            variants={subtitleVariants}
            className="mx-auto max-w-4xl text-[clamp(1.125rem,4vw,2.5rem)] font-medium leading-snug text-neutral-300 light:text-neutral-600 tracking-tight text-balance"
          >
            {portfolioData.role}
          </motion.p>
        </div>

        {/* Tagline */}
        <motion.p
          variants={taglineVariants}
          className="max-w-3xl text-[clamp(1rem,3.5vw,1.375rem)] text-neutral-300 light:text-neutral-600 leading-relaxed"
        >
          {portfolioData.tagline} {portfolioData.bio}
        </motion.p>

        {/* Ask Me Anything — feeds the same AI Assistant chat panel */}
        <motion.form
          id="hero-ask"
          variants={askVariants}
          onSubmit={handleAskSubmit}
          className="relative w-full max-w-md flex items-center gap-2"
        >
          <div className="relative flex-1">
            <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-violet-400" />
            <input
              type="text"
              value={heroQuery}
              onChange={(e) => setHeroQuery(e.target.value)}
              placeholder="Ask me anything about my work..."
              className="w-full min-h-12 pl-11 pr-14 sm:pr-4 py-3 rounded-full bg-neutral-900/60 light:bg-white border border-neutral-800 light:border-neutral-200 text-base sm:text-sm text-white light:text-neutral-900 placeholder-neutral-500 focus:outline-none focus:border-violet-500/60 transition-colors"
            />
          </div>
          {/* On phones the send button sits inside the pill, on the right */}
          <MagneticButton className="absolute right-1 top-1/2 -translate-y-1/2 sm:static sm:translate-y-0">
            <button
              type="submit"
              aria-label="Ask"
              className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white transition-all shadow-lg shadow-violet-500/20 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </MagneticButton>
        </motion.form>

        {/* CTA Buttons */}
        <motion.div
          variants={ctaVariants}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center mt-1 sm:mt-2 w-full sm:w-auto justify-center"
        >
          <MagneticButton className="w-full sm:w-auto flex sm:inline-flex">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="w-full inline-flex items-center justify-center gap-2 px-6 min-h-12 text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 rounded-full transition-all duration-200 shadow-lg shadow-violet-500/20 cursor-pointer"
            >
              Explore Projects
              <ArrowRight className="w-4 h-4" />
            </motion.a>
          </MagneticButton>
          <motion.a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download
            whileHover={{ y: -2, scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 min-h-12 text-sm font-semibold text-white light:text-neutral-900 bg-neutral-905 light:bg-white border border-neutral-850 light:border-neutral-200 rounded-full hover:bg-neutral-900 light:hover:bg-neutral-100 transition-all duration-200"
          >
            Download Resume
            <Download className="w-4 h-4" />
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03 }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 min-h-12 text-sm font-semibold text-neutral-400 light:text-neutral-700 hover:text-white light:hover:text-neutral-950 underline-offset-4 decoration-2 hover:underline transition-all duration-200"
          >
            Get In Touch
          </motion.a>
        </motion.div>

        {/* Currently Building */}
        <motion.div
          variants={buildingVariants}
          className="flex flex-col items-center gap-2 mt-1 sm:mt-2 w-full"
        >
          <span className="text-[10px] uppercase tracking-widest text-neutral-500 font-extrabold">Currently Building</span>
          <div
            className="flex items-start sm:items-center gap-2.5 w-full max-w-lg sm:w-auto sm:max-w-none px-4 py-3 sm:py-2.5 rounded-2xl bg-neutral-900/40 light:bg-white border border-neutral-850 light:border-neutral-200 text-xs font-semibold text-left sm:text-center text-neutral-300 light:text-neutral-700 shadow-md shadow-violet-950/5"
          >
            <span className="flex h-2 w-2 relative shrink-0 mt-1 sm:mt-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
            </span>
            <span className="min-w-0 leading-relaxed">
              <span className="text-neutral-550 light:text-neutral-500 font-normal">ML Bug-Fixing Agent:</span> Localizing bugs with an explainable ranker, fixing them in a sandbox, and opening a reviewed PR
            </span>
          </div>
        </motion.div>

        {/* Social Icons */}
        <motion.div variants={socialVariants} className="flex items-center gap-2 mt-1 sm:mt-2">
          <motion.a
            href={portfolioData.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -3, scale: 1.1 }}
            className="w-11 h-11 flex items-center justify-center text-neutral-400 light:text-neutral-500 hover:text-white light:hover:text-neutral-900 transition-colors"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-5 h-5" />
          </motion.a>
          <motion.a
            href={portfolioData.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -3, scale: 1.1 }}
            className="w-11 h-11 flex items-center justify-center text-neutral-400 light:text-neutral-500 hover:text-white light:hover:text-neutral-900 transition-colors"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon className="w-5 h-5" />
          </motion.a>
          <motion.a
            href={`mailto:${portfolioData.socials.email}`}
            whileHover={{ y: -3, scale: 1.1 }}
            className="w-11 h-11 flex items-center justify-center text-neutral-400 light:text-neutral-500 hover:text-white light:hover:text-neutral-900 transition-colors"
            aria-label="Send Email"
          >
            <Mail className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}

