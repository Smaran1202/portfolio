"use client";

import React, { useState, useEffect } from "react";
import { X, ArrowUpRight, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./ThemeProvider";

const NAV_ITEMS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Recognition", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

// Seven links plus the logo and Resume need ~960px, so the full pill nav starts
// here and everything below it uses the hamburger sheet.
const NAV_BREAKPOINT_PX = 960;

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
  const [activeSection, setActiveSection] = useState("Home");
  const { toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      // Simple scroll-position logic for the active state highlight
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
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // While the sheet is open: lock body scroll and close on Escape.
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  // Resizing up to the desktop nav should never leave the sheet (and scroll lock) behind.
  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${NAV_BREAKPOINT_PX}px)`);
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setIsOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const iconButtonClass =
    "w-11 h-11 text-neutral-400 light:text-neutral-500 hover:text-white light:hover:text-neutral-900 transition-colors flex items-center justify-center touch-manipulation rounded-full";
  const iconShellClass =
    "flex bg-neutral-950 light:bg-white backdrop-blur-md border border-neutral-900/60 light:border-neutral-200 rounded-full p-0.5 hover:border-neutral-800 light:hover:border-neutral-300 transition-colors";

  return (
    <>
      {/* Outside-tap overlay for the mobile sheet */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/40 light:bg-black/20 backdrop-blur-sm z-30 min-[960px]:hidden pointer-events-auto"
          />
        )}
      </AnimatePresence>

      {/*
        Equal side gutters. From sm up they are 72px, which also reserves the
        right-hand gutter the theme cord hangs in, so no header control can sit
        under it.
      */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-4 sm:top-6 left-0 w-full z-50 px-5 sm:px-[72px] flex justify-center pointer-events-none"
      >
        <div className="w-full max-w-7xl flex items-center justify-between gap-3 pointer-events-auto">
          {/* Left Side: Logo */}
          <a
            href="#hero"
            className="text-xl font-bold tracking-tight text-white light:text-neutral-900 flex items-center gap-1 group bg-neutral-950 light:bg-white backdrop-blur-md border border-neutral-900/60 light:border-neutral-200 rounded-full px-4 min-h-11 hover:border-neutral-800 light:hover:border-neutral-300 transition-colors"
          >
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 light:from-violet-600 light:to-sky-600 bg-clip-text text-transparent">
              Smaran.
            </span>
          </a>

          {/* Center: Floating Pill Navbar */}
          <div className="hidden min-[960px]:flex items-center bg-neutral-900 light:bg-white backdrop-blur-md border border-neutral-900/60 light:border-neutral-200 rounded-full p-1.5 shadow-lg shadow-black/10 light:shadow-black/5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.label;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`relative px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-300 rounded-full ${
                    isActive ? "text-white light:text-neutral-900" : "text-neutral-400 light:text-neutral-500 hover:text-white light:hover:text-neutral-900"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activePill"
                      className="absolute inset-0 bg-neutral-800/80 light:bg-neutral-100 border border-neutral-700/40 light:border-neutral-200 rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Right Side: Theme button (phones), Resume, menu toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Phones have no pull cord, so they get a compact icon toggle */}
            <div className="sm:hidden">
              <div className={iconShellClass}>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className={iconButtonClass}
                  aria-label="Toggle light/dark theme"
                >
                  {/* Icon swaps via CSS (not theme state) so SSR and hydration markup match */}
                  <Sun className="w-5 h-5 light:hidden" />
                  <Moon className="w-5 h-5 hidden light:block" />
                </button>
              </div>
            </div>

            {/* "Resume" views the PDF in a new tab; the hero button downloads it. */}
            <motion.a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -1, scale: 1.02 }}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 pointer-coarse:min-h-11 text-xs font-semibold text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 rounded-full transition-all duration-200 shadow-sm"
            >
              Resume
              <ArrowUpRight className="w-3.5 h-3.5" />
            </motion.a>

            {/* Mobile menu toggle button */}
            <div className={`min-[960px]:hidden ${iconShellClass}`}>
              <button
                type="button"
                onClick={() => setIsOpen((open) => !open)}
                className={iconButtonClass}
                aria-label="Toggle navigation menu"
                aria-expanded={isOpen}
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu2Icon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile navigation sheet */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="min-[960px]:hidden absolute top-full left-5 right-5 sm:left-[72px] sm:right-[72px] mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain bg-neutral-950/95 light:bg-white/95 border border-neutral-900/85 light:border-neutral-200 backdrop-blur-lg rounded-3xl pointer-events-auto"
            >
              <div className="p-3 flex flex-col gap-1.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.label;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        setIsOpen(false);
                        // Let the sheet unlock body scroll and finish fading out
                        // before scrolling; starting while it animates gets cancelled.
                        setTimeout(() => {
                          document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
                        }, 300);
                      }}
                      className={`text-sm font-semibold transition-colors min-h-12 flex items-center px-4 w-full rounded-xl touch-manipulation ${
                        isActive
                          ? "text-violet-400 light:text-violet-700 bg-violet-500/5 border border-violet-500/20 font-bold"
                          : "text-neutral-300 light:text-neutral-600 hover:text-white light:hover:text-neutral-900 hover:bg-neutral-900/40 light:hover:bg-neutral-100 border border-transparent"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}

                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="mt-1 inline-flex items-center justify-center gap-1.5 min-h-12 text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 rounded-xl transition-all duration-200 touch-manipulation"
                >
                  Resume
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
