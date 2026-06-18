"use client";

import React, { useRef } from "react";
import { ArrowRight, Mail, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { portfolioData } from "../data/portfolio";
import { motion, useScroll, useTransform } from "framer-motion";
import SplitText from "./animations/SplitText";
import MagneticButton from "./animations/MagneticButton";

const easeExpo = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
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
      className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-20 pb-8 sm:pt-32 sm:pb-20 overflow-hidden md:px-12"
    >
      {/* Background gradients for premium feel with GPU parallax */}
      <motion.div
        style={{ y: backgroundY, opacity: backgroundOpacity, willChange: "transform, opacity" }}
        className="absolute inset-0 -z-10 overflow-hidden pointer-events-none"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,var(--primary-glow),transparent_50%)]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-violet-500/5 rounded-full blur-[120px]" />
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl text-center flex flex-col items-center gap-6 sm:gap-8"
      >
        {/* Status Badge */}
        <motion.div
          variants={badgeVariants}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-medium text-neutral-300"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Available for new opportunities
        </motion.div>

        {/* Name and Role */}
        <div className="space-y-4">
          <motion.h1
            variants={titleVariants}
            className="text-[clamp(1.75rem,8vw,3.5rem)] font-bold tracking-tight text-white leading-tight sm:leading-none text-center"
          >
            Hi, I&apos;m{" "}
            <SplitText
              text={portfolioData.name}
              type="char"
              animateInline={false} // Inherited from parent titleVariants
              className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent"
            />
          </motion.h1>
          <motion.p
            variants={subtitleVariants}
            className="text-xl sm:text-2xl md:text-3xl font-semibold text-neutral-300 tracking-tight"
          >
            {portfolioData.role}
          </motion.p>
        </div>

        {/* Tagline */}
        <motion.p
          variants={taglineVariants}
          className="max-w-2xl text-base sm:text-lg text-neutral-300 leading-relaxed"
        >
          {portfolioData.tagline} {portfolioData.bio}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={ctaVariants}
          className="flex flex-col sm:flex-row gap-4 items-center mt-4 w-full max-w-sm sm:max-w-none justify-center"
        >
          <MagneticButton className="w-full sm:w-auto flex sm:inline-flex">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 rounded-full transition-all duration-200 shadow-lg shadow-violet-500/20 cursor-pointer"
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
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-neutral-905 border border-neutral-850 rounded-full hover:bg-neutral-900 transition-all duration-200"
          >
            Download Resume
            <Download className="w-4 h-4" />
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03 }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-neutral-400 hover:text-white transition-all duration-200"
          >
            Get In Touch
          </motion.a>
        </motion.div>

        {/* Currently Building */}
        <motion.div
          variants={buildingVariants}
          className="flex flex-col items-center gap-2 mt-4"
        >
          <span className="text-[10px] uppercase tracking-widest text-neutral-500 font-extrabold">Currently Building</span>
          <div
            className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-neutral-900/40 border border-neutral-850 text-xs font-semibold text-neutral-300 shadow-md shadow-violet-950/5"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
            </span>
            <span className="text-neutral-550 font-normal">TracePilot:</span> Building the black box recorder for AI agents
          </div>
        </motion.div>

        {/* Social Icons */}
        <motion.div variants={socialVariants} className="flex items-center gap-6 mt-8">
          <motion.a
            href={portfolioData.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -3, scale: 1.1 }}
            className="text-neutral-400 hover:text-white transition-colors"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-5 h-5" />
          </motion.a>
          <motion.a
            href={portfolioData.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -3, scale: 1.1 }}
            className="text-neutral-400 hover:text-white transition-colors"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon className="w-5 h-5" />
          </motion.a>
          <motion.a
            href={`mailto:${portfolioData.socials.email}`}
            whileHover={{ y: -3, scale: 1.1 }}
            className="text-neutral-400 hover:text-white transition-colors"
            aria-label="Send Email"
          >
            <Mail className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}

