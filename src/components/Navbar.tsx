"use client";

import React, { useState, useEffect } from "react";
import { X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_ITEMS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

function Menu2Icon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="4" y1="6" x2="20" y2="6" />
      <line x1="4" y1="12" x2="14" y2="12" />
      <line x1="4" y1="18" x2="18" y2="18" />
    </svg>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple intersection observer logic for active state highlight
      const scrollPosition = window.scrollY + 200;
      for (const item of NAV_ITEMS) {
        const el = document.querySelector(item.href);
        if (el) {
          const top = (el as HTMLElement).offsetTop;
          const height = (el as HTMLElement).offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.label);
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Background click interceptor overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 md:hidden pointer-events-auto"
          />
        )}
      </AnimatePresence>

      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-6 left-0 w-full z-50 px-6 md:px-12 flex justify-center pointer-events-none"
      >
        {/* Outer Floating Wrapper */}
        <div
          className={`w-full max-w-7xl flex items-center justify-between pointer-events-auto transition-all duration-300 ${
            scrolled ? "px-2" : "px-0"
          }`}
        >
          {/* Left Side: Logo */}
          <a
            href="#hero"
            className="text-xl font-bold tracking-tight text-white flex items-center gap-1 group bg-neutral-950 backdrop-blur-md border border-neutral-900/60 rounded-full px-4 py-2 hover:border-neutral-800 transition-colors"
          >
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Smaran.
            </span>
          </a>

          {/* Center: Floating Pill Navbar */}
          <div className="hidden md:flex items-center bg-neutral-900 backdrop-blur-md border border-neutral-900/60 rounded-full p-1.5 shadow-lg shadow-black/10">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.label;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`relative px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-300 rounded-full ${
                    isActive ? "text-white" : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activePill"
                      className="absolute inset-0 bg-neutral-800/80 border border-neutral-700/40 rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Right Side: Actions (Resume + Hamburger menu toggle) */}
          <div className="flex items-center gap-3">
            <motion.a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download
              whileHover={{ y: -1, scale: 1.02 }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 text-xs font-semibold text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 rounded-full transition-all duration-200 shadow-sm"
            >
              Resume
              <ArrowUpRight className="w-3.5 h-3.5" />
            </motion.a>

            {/* Mobile menu toggle button */}
            <div className="md:hidden flex bg-neutral-950 backdrop-blur-md border border-neutral-900/60 rounded-full p-0.5 hover:border-neutral-800 transition-colors">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-11 h-11 text-neutral-400 hover:text-white transition-colors flex items-center justify-center touch-manipulation rounded-full"
                aria-label="Toggle navigation menu"
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu2Icon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="md:hidden absolute top-full left-6 right-6 mt-2 bg-neutral-950/95 border border-neutral-900/85 backdrop-blur-lg rounded-3xl overflow-hidden pointer-events-auto"
            >
              <div className="px-4 py-4 flex flex-col gap-1.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.label;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`text-sm font-semibold transition-colors py-3 px-4 w-full block rounded-xl touch-manipulation ${
                        isActive
                          ? "text-violet-400 bg-violet-500/5 border border-violet-500/20 font-bold"
                          : "text-neutral-300 hover:text-white hover:bg-neutral-900/40 border border-transparent"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
