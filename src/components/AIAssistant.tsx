"use client";

import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useChat } from "./ChatProvider";

const QUICK_PROMPTS = [
  "Tell me about DocIntel",
  "What is AgentOS?",
  "Tell me about LivingArchitecture",
  "What are your core skills?",
  "How can I contact you?",
];

export default function AIAssistant() {
  const { messages, isOpen, setIsOpen, sendMessage } = useChat();
  const [inputVal, setInputVal] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  // The hero already has an "Ask me anything" input, so the floating button stays
  // hidden while it is on screen. Starts true to avoid a flash before we measure.
  const [heroAskInView, setHeroAskInView] = useState(true);

  useEffect(() => {
    const heroAsk = document.getElementById("hero-ask");
    if (!heroAsk) return;
    const observer = new IntersectionObserver(([entry]) => setHeroAskInView(entry.isIntersecting));
    observer.observe(heroAsk);
    return () => observer.disconnect();
  }, []);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;
    sendMessage(textToSend);
    setInputVal("");
  };

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 sm:bottom-6 sm:right-6 z-50">
        <AnimatePresence>
          {(isOpen || !heroAskInView) && (
            <motion.button
              key="chat-fab"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => setIsOpen(!isOpen)}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="relative w-14 h-14 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white flex items-center justify-center shadow-xl shadow-violet-500/20 z-50 border border-violet-500/30"
              aria-label={isOpen ? "Close AI Assistant" : "Open AI Assistant"}
            >
              {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
              {!isOpen && (
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-neutral-950 light:border-neutral-50 rounded-full" />
              )}
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Chat window panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
            className="fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-4 sm:bottom-24 sm:right-6 w-[calc(100vw-2rem)] sm:w-[400px] h-[500px] max-h-[calc(100dvh-8rem)] bg-neutral-950 light:bg-white border border-neutral-900 light:border-neutral-200 rounded-3xl z-40 flex flex-col shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-neutral-900/60 light:bg-neutral-100 backdrop-blur-md px-5 py-4 border-b border-neutral-900/80 light:border-neutral-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white light:text-neutral-900 tracking-tight">AI Assistant</h4>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span className="text-[10px] text-neutral-550 light:text-neutral-500 font-medium">Online & Ready</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="w-11 h-11 flex items-center justify-center rounded-xl bg-neutral-950/60 light:bg-white border border-neutral-900 light:border-neutral-200 text-neutral-400 hover:text-white light:hover:text-neutral-900 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 scrollbar-thin">
              {messages.map((msg) => {
                const isBot = msg.sender === "bot";
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isBot ? "justify-start" : "justify-end"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed ${
                        isBot
                          ? "bg-neutral-900/60 light:bg-neutral-100 border border-neutral-900/80 light:border-neutral-200 text-neutral-200 light:text-neutral-800 rounded-tl-none font-medium"
                          : "bg-violet-600/90 text-white rounded-tr-none font-semibold shadow-sm"
                      }`}
                    >
                      {/* Very basic markdown bold parsing for clean UI list styles */}
                      {msg.text.split("\n").map((line, lIdx) => {
                        const boldRegex = /\*\*(.*?)\*\*/g;
                        const boldMatches = line.match(boldRegex);

                        if (boldMatches) {
                          return (
                            <p key={lIdx} className="mb-1">
                              {line.split(boldRegex).map((chunk, cIdx) => {
                                if (cIdx % 2 === 1) {
                                  return <strong key={cIdx} className="text-violet-300 font-extrabold">{chunk}</strong>;
                                }
                                return chunk;
                              })}
                            </p>
                          );
                        }

                        // Link parsing
                        const linkRegex = /\[(.*?)\]\((.*?)\)/g;
                        if (line.match(linkRegex)) {
                          return (
                            <p key={lIdx} className="mb-1">
                              {line.split(linkRegex).map((chunk, cIdx) => {
                                if (cIdx % 3 === 1) {
                                  const url = line.split(linkRegex)[cIdx + 1];
                                  return (
                                    <a
                                      key={cIdx}
                                      href={url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-violet-400 hover:underline font-bold"
                                    >
                                      {chunk}
                                    </a>
                                  );
                                }
                                if (cIdx % 3 === 2) return null; // url chunk skipped
                                return chunk;
                              })}
                            </p>
                          );
                        }

                        return <p key={lIdx} className="mb-1">{line}</p>;
                      })}
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick replies suggestion chips */}
            {messages.length === 1 && (
              <div className="px-5 py-2 flex flex-wrap gap-1.5 border-t border-neutral-900/40 light:border-neutral-200 bg-neutral-950/20 light:bg-neutral-50">
                {QUICK_PROMPTS.map((prompt, pIdx) => (
                  <button
                    key={pIdx}
                    onClick={() => handleSendMessage(prompt)}
                    className="text-[10px] sm:text-xs font-semibold px-3 py-1.5 pointer-coarse:min-h-11 rounded-full bg-neutral-900 light:bg-white border border-neutral-850/80 light:border-neutral-200 hover:border-violet-500/40 text-neutral-400 light:text-neutral-500 hover:text-white light:hover:text-neutral-900 transition-all cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {/* Footer Input Box */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputVal);
              }}
              className="p-4 border-t border-neutral-900 light:border-neutral-200 flex items-center gap-2 bg-neutral-950/60 light:bg-white"
            >
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 min-w-0 min-h-11 px-4 py-2.5 rounded-xl bg-neutral-900 light:bg-neutral-100 border border-neutral-850/80 light:border-neutral-200 text-base sm:text-sm text-white light:text-neutral-900 placeholder-neutral-500 focus:outline-none focus:border-violet-500/60 transition-colors"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="w-11 h-11 shrink-0 flex items-center justify-center rounded-xl bg-violet-600 hover:bg-violet-500 text-white transition-colors cursor-pointer shadow-sm shadow-violet-500/10"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
