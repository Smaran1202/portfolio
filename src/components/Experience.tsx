"use client";

import React from "react";
import { Briefcase } from "lucide-react";
import { portfolioData } from "../data/portfolio";
import { motion, Variants } from "framer-motion";
import SplitText from "./animations/SplitText";

export default function Experience() {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 24, opacity: 0 },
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
    <section id="experience" className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-neutral-900/60 light:border-neutral-200">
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
              04 / Timeline
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white light:text-neutral-900">
              <SplitText type="word" text="Professional Journey" />
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-300 light:text-neutral-600 leading-relaxed max-w-sm">
            Detailed breakdown of my engineering roles, core contributions, and technical leadership across different teams.
          </p>
        </motion.div>

        {/* Right Side: Timeline items */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="lg:col-span-8 relative pl-6 sm:pl-8 border-l border-neutral-900 light:border-neutral-200 space-y-12"
        >
          {portfolioData.experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative group"
            >
              {/* Timeline Indicator Node */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 flex items-center justify-center">
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className="w-4 h-4 rounded-full bg-neutral-950 light:bg-white border border-neutral-800 light:border-neutral-300 flex items-center justify-center group-hover:border-violet-400 transition-colors duration-300"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-neutral-700 light:bg-neutral-300 group-hover:bg-violet-400 transition-colors duration-300" />
                </motion.div>
              </div>

              {/* Content Card */}
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div className="order-2 sm:order-1">
                    <h3 className="text-lg font-bold text-white light:text-neutral-900 group-hover:text-violet-300 transition-colors duration-300">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-neutral-400 light:text-neutral-500 flex items-center gap-1.5 pt-0.5">
                      <Briefcase className="w-3.5 h-3.5 text-neutral-500 light:text-neutral-400" />
                      {exp.company}
                    </p>
                  </div>
                  <span className="order-1 sm:order-2 text-xs font-semibold text-neutral-500 bg-neutral-900 light:bg-neutral-100 border border-neutral-800/80 light:border-neutral-200 px-2.5 py-1 rounded-full w-fit">
                    {exp.period}
                  </span>
                </div>

                {/* Bullet Points */}
                <ul className="space-y-2.5">
                  {exp.description.map((desc, dIdx) => (
                    <li
                      key={dIdx}
                      className="text-sm sm:text-base text-neutral-300 light:text-neutral-600 leading-relaxed list-disc list-outside ml-4"
                    >
                      {desc}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
