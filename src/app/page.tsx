import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import AIAssistant from "@/components/AIAssistant";
import ScrollProgress from "@/components/animations/ScrollProgress";
import ThemeCord from "@/components/animations/ThemeCord";
import TextMarquee from "@/components/animations/TextMarquee";
import FloatingBubbles from "@/components/animations/FloatingBubbles";

const MARQUEE_ITEMS = ["AI ENGINEER", "RAG SYSTEMS", "AGENTIC WORKFLOWS", "FULL-STACK DEVELOPER"];

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col max-sm:pb-20 text-neutral-100 light:text-neutral-900 selection:bg-violet-500/30 selection:text-white light:selection:text-neutral-900">
      {/* Floating bubbles (body supplies the themed background color) */}
      <FloatingBubbles />

      {/* Global Background Grid Pattern */}
      <div className="fixed inset-0 -z-15 bg-[linear-gradient(to_right,rgba(128,128,128,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.015)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      {/* Scroll Progress Indicator */}
      <ScrollProgress />

      {/* Light/Dark Theme Pull-Cord */}
      <ThemeCord />

      {/* Header / Navigation */}
      <Navbar />

      {/* Page Sections */}
      <main className="flex-grow">
        <Hero />
        <TextMarquee items={MARQUEE_ITEMS} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Contact />
      </main>

      {/* AI Bot Assistant */}
      <AIAssistant />

      {/* Footer */}
      <Footer />
    </div>
  );
}

