"use client";

import React from "react";
import { Award } from "lucide-react";
import { portfolioData } from "../data/portfolio";
import { motion, Variants } from "framer-motion";
import SplitText from "./animations/SplitText";

export default function Achievements() {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section id="achievements" className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-neutral-900/60 light:border-neutral-200">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

        {/* Left Side: Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-4 space-y-4"
        >
          <div className="space-y-2">
            <span className="text-xs font-semibold tracking-wider text-cyan-400 uppercase">
              05 / Recognition
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white light:text-neutral-900">
              <SplitText type="word" text="Achievements & Certifications" />
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-300 light:text-neutral-600 leading-relaxed max-w-sm">
            Hackathons, simulations, and coursework that have shaped how I build and ship.
          </p>
        </motion.div>

        {/* Right Side: Achievement cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {portfolioData.achievements.map((item, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="flex items-start gap-4 p-5 rounded-2xl bg-neutral-900/40 light:bg-white border border-neutral-800/80 light:border-neutral-200 hover:border-violet-500/30 transition-colors duration-300"
            >
              <div className="p-2.5 rounded-xl bg-neutral-950 light:bg-neutral-50 border border-neutral-800 light:border-neutral-200 text-violet-400 shrink-0">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-bold text-white light:text-neutral-900 leading-snug">{item.title}</p>
                <p className="text-xs text-neutral-400 light:text-neutral-500 mt-1">{item.issuer}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
