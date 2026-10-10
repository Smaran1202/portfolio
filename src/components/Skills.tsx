"use client";

import React from "react";
import { motion } from "framer-motion";
import SplitText from "./animations/SplitText";
import SkillsGrid from "./SkillsGrid";
import CursorSpotlight from "./animations/CursorSpotlight";

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-neutral-900/60 light:border-neutral-200">
      <CursorSpotlight color="rgba(6, 182, 212, 0.14)" size={500} />
      <div className="max-w-[1100px] mx-auto w-full space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl space-y-2"
        >
          <span className="text-xs font-semibold tracking-wider text-cyan-400 uppercase">
            02 / Skills
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white light:text-neutral-900">
            <SplitText type="word" text="Technical Arsenal & Expertise" />
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 light:text-neutral-600 leading-relaxed">
            A curated summary of technologies, frameworks, and practices Siva Sai Smaran specializes in to build premium systems.
          </p>
        </motion.div>

        {/* Filterable, Weighted Skills Grid */}
        <SkillsGrid />
      </div>
    </section>
  );
}
