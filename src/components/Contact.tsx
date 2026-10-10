"use client";

import React, { useState } from "react";
import { Mail, Send, CheckCircle2 } from "lucide-react";
import { portfolioData } from "../data/portfolio";
import { motion } from "framer-motion";
import SplitText from "./animations/SplitText";
import MagneticButton from "./animations/MagneticButton";

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "8a1f3c51-d4d8-4025-8663-8fad1b77e067",
          name: formState.name,
          email: formState.email,
          message: formState.message,
          subject: "New Message from Siva's Portfolio",
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus("success");
        setFormState({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 4000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 4000);
      }
    } catch (error) {
      console.error("Submission error:", error);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-neutral-900/60 light:border-neutral-200">
      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-12 gap-12 lg:gap-16">
        
        {/* Left Side: Text and direct contact info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="min-w-0 lg:col-span-5 space-y-8"
        >
          <div className="space-y-3">
            <span className="text-xs font-semibold tracking-wider text-violet-400 uppercase">
              06 / Connect
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white light:text-neutral-900 leading-tight">
              <SplitText type="word" text="Let's Architect Production-Ready AI Systems" />
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 light:text-neutral-600 leading-relaxed">
              Whether you are looking to hire an AI Engineer, collaborate on Agentic RAG workflows, or discuss scalable Next.js and FastAPI patterns, let&apos;s connect.
            </p>
          </div>

          <div className="space-y-4">
            <motion.a
              href={`mailto:${portfolioData.socials.email}`}
              whileHover={{ y: -3, borderColor: "rgba(168, 85, 247, 0.4)" }}
              className="inline-flex items-center gap-3 p-4 rounded-2xl bg-neutral-900/40 light:bg-white border border-neutral-800/80 light:border-neutral-200 transition-colors duration-300 w-full sm:w-fit group"
            >
              <div className="p-2.5 rounded-xl bg-neutral-950 light:bg-neutral-50 border border-neutral-800 light:border-neutral-200 text-violet-400 group-hover:text-white light:group-hover:text-violet-600 transition-colors duration-300">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-neutral-500 font-medium">Direct Email</p>
                <p className="text-sm font-semibold text-white light:text-neutral-900 group-hover:text-violet-300 light:group-hover:text-violet-600 transition-colors">
                  {portfolioData.socials.email}
                </p>
              </div>
            </motion.a>
          </div>
        </motion.div>

        {/* Right Side: Interactive Form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="min-w-0 lg:col-span-7"
        >
          <form
            onSubmit={handleSubmit}
            className="p-8 sm:p-10 rounded-3xl bg-neutral-900/30 light:bg-white border border-neutral-800/80 light:border-neutral-200 space-y-6 relative overflow-hidden"
          >
            {/* Background decorative glow */}
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-violet-500/5 rounded-full blur-3xl -z-10" />

            <div className="grid grid-cols-[minmax(0,1fr)] sm:grid-cols-2 gap-6">
              {/* Name Input */}
              <div className="space-y-2">
                <label htmlFor="name" className="text-xs font-semibold text-neutral-400 light:text-neutral-500 uppercase tracking-wider">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl bg-neutral-950 light:bg-neutral-50 border border-neutral-800/80 light:border-neutral-200 focus:border-violet-500/80 focus:outline-none text-white light:text-neutral-900 text-base sm:text-sm transition-colors"
                />
              </div>

              {/* Email Input */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-xs font-semibold text-neutral-400 light:text-neutral-500 uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-neutral-950 light:bg-neutral-50 border border-neutral-800/80 light:border-neutral-200 focus:border-violet-500/80 focus:outline-none text-white light:text-neutral-900 text-base sm:text-sm transition-colors"
                />
              </div>
            </div>

            {/* Message Area */}
            <div className="space-y-2">
              <label htmlFor="message" className="text-xs font-semibold text-neutral-400 light:text-neutral-500 uppercase tracking-wider">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder="Hi Siva, I would love to collaborate on a new project..."
                className="w-full px-4 py-3 rounded-xl bg-neutral-950 light:bg-neutral-50 border border-neutral-800/80 light:border-neutral-200 focus:border-violet-500/80 focus:outline-none text-white light:text-neutral-900 text-base sm:text-sm transition-colors resize-none"
              />
            </div>

            {/* Submit Button & Status Message */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
              <MagneticButton className="w-full sm:w-auto">
                <motion.button
                  type="submit"
                  disabled={status === "sending" || status === "success"}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 w-full ${
                    status === "success"
                      ? "bg-emerald-500 text-white cursor-default"
                      : "bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white cursor-pointer"
                  }`}
                >
                  {status === "idle" && (
                    <>
                      Send Message
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                  {status === "sending" && (
                    <>
                      Sending...
                      <div className="w-4 h-4 border-2 border-neutral-950 border-t-transparent rounded-full animate-spin" />
                    </>
                  )}
                  {status === "success" && (
                    <>
                      Sent Successfully!
                      <CheckCircle2 className="w-4 h-4" />
                    </>
                  )}
                </motion.button>
              </MagneticButton>

              {status === "success" && (
                <span className="text-xs text-emerald-400 font-medium flex items-center gap-1.5 animate-pulse">
                  Thank you! I will reply shortly.
                </span>
              )}

              {status === "error" && (
                <span className="text-xs text-rose-500 font-medium flex items-center gap-1.5 animate-pulse">
                  Something went wrong. Please try again or email directly.
                </span>
              )}
            </div>
          </form>
        </motion.div>

      </div>
    </section>
  );
}
