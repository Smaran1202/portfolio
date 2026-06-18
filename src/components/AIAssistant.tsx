"use client";

import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

const QUICK_PROMPTS = [
  "Tell me about DocIntel",
  "What is AgentOS?",
  "Tell me about VeriDocs",
  "What are your core skills?",
  "How can I contact you?",
];

export default function AIAssistant() {
  const messageIdRef = useRef(0);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "initial",
      text: "Hello there! I'm here to help you explore my portfolio. Ask me anything!",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputVal, setInputVal] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  // Local Rule-Based Fallback Engine
  const handleLocalFallback = (userText: string) => {
    const text = userText.toLowerCase().trim();
    let reply = "";

    if (text.includes("docintel")) {
      reply = `**DocIntel** is Siva's full-stack multi-cloud AI document intelligence platform built with **FastAPI, React, PostgreSQL, ChromaDB, and Google Gemini**. 
      
It supports PDF, DOCX, and image-based document analysis, context-aware Q&A, automated summaries, risk extraction, and JWT auth. Check out the demo here: [DocIntel Demo](https://doc-intel-olive.vercel.app/)`;
    } else if (text.includes("agentos") || text.includes("agent os")) {
      reply = `**AgentOS** is an enterprise-grade multi-agent AI workspace built with **Next.js, TypeScript, FastAPI, Gemini, Qdrant Cloud, and LangGraph**. 

It coordinates multiple agents (Planner, Research, and Report) to analyze documents and GitHub repos. Check out the demo here: [AgentOS Demo](https://agent-os-seven-theta.vercel.app/)`;
    } else if (text.includes("veridocs")) {
      reply = `**VeriDocs** is a full-stack AI document intelligence application built with **React, Vite, FastAPI, Groq API, Sentence-Transformers, and FAISS**. 

It handles PDF/DOCX uploads, semantic Q&A with exact citations, and document comparison workflows. Check out the demo here: [VeriDocs Demo](https://veridocs-two.vercel.app/)`;
    } else if (text.includes("projects") || text.includes("stuff i built")) {
      reply = `Siva has built several high-performance AI projects:
1. **AgentOS** (Multi-agent workspace)
2. **DocIntel** (Multi-cloud document analysis)
3. **VeriDocs** (Semantic Q&A application)

Which one would you like to hear more about?`;
    } else if (text.includes("skill") || text.includes("tech") || text.includes("stack")) {
      reply = `Siva specializes in AI/Machine Learning & Web Engineering:
- **AI/ML**: Generative AI, LLMs, RAG, AI Agents, Vector Databases (Qdrant, ChromaDB, FAISS), LangGraph.
- **Frameworks**: React.js, Next.js, Node.js, FastAPI, Streamlit.
- **Languages**: Python, Java, SQL.
- **Databases**: PostgreSQL, MongoDB.`;
    } else if (text.includes("contact") || text.includes("email") || text.includes("reach")) {
      reply = `You can reach out to Siva through the following channels:
- 📧 **Email**: smaran1244@gmail.com
- 💼 **LinkedIn**: [Siva Sai Smaran](https://www.linkedin.com/in/smaran-pidathala-9756b527b/)
- 💻 **GitHub**: [github.com/Smaran1202](https://github.com/Smaran1202)

Feel free to send a message via the Contact Form section on this page!`;
    } else if (text.includes("intern") || text.includes("experience") || text.includes("job")) {
      reply = `Siva interned at **VISWAM.AI** (in partnership with Meta, IIIT Hyderabad, and Swecha Telangana) from June to July 2025. 

He contributed to multilingual AI initiatives, dataset preprocessing, prompt engineering, and model evaluation to enhance Indian language Large Language Models (LLMs).`;
    } else if (text.includes("education") || text.includes("university") || text.includes("gpa")) {
      reply = `Siva is pursuing a **B-Tech in Computer Science** at **VIT-AP University** (expected graduation May 2027) with a current **GPA of 8.4/10**.`;
    } else {
      reply = `Hi! I'm Siva's AI Assistant. Ask me about his projects (**DocIntel**, **AgentOS**, **VeriDocs**), his technical **skills**, his **internship** at VISWAM.AI, or how to **contact** him!`;
    }

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-msg-${++messageIdRef.current}`,
          text: reply,
          sender: "bot",
          timestamp: new Date(),
        },
      ]);
    }, 700);
  };

  // Main chatbot response router
  const handleBotResponse = async (userText: string) => {
    try {
      // Map history to match api requirements
      const chatHistory = messages.map(msg => ({
        role: msg.sender === "bot" ? "model" : "user",
        parts: [{ text: msg.text }]
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userText, history: chatHistory }),
      });

      if (!response.ok) {
        throw new Error("Gemini API backend error");
      }

      const data = await response.json();
      if (data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-msg-${++messageIdRef.current}`,
            text: data.reply,
            sender: "bot",
            timestamp: new Date(),
          },
        ]);
      } else {
        throw new Error("Invalid response schema");
      }
    } catch {
      console.warn("Gemini API not configured or failed on server. Falling back to local rules engine.");
      handleLocalFallback(userText);
    }
  };

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Append user message
    const userMsg: Message = {
      id: `user-msg-${++messageIdRef.current}`,
      text: textToSend,
      sender: "user",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");

    // Trigger bot reply
    handleBotResponse(textToSend);
  };

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="relative w-14 h-14 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white flex items-center justify-center shadow-xl shadow-violet-500/20 z-50 border border-violet-500/30"
          aria-label="Open AI Assistant"
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
          {!isOpen && (
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-neutral-950 rounded-full" />
          )}
        </motion.button>
      </div>

      {/* Chat window panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
            className="fixed bottom-24 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-[400px] h-[500px] bg-neutral-950 border border-neutral-900 rounded-3xl z-40 flex flex-col shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-neutral-900/60 backdrop-blur-md px-5 py-4 border-b border-neutral-900/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white tracking-tight">AI Assistant</h4>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span className="text-[10px] text-neutral-550 font-medium">Online & Ready</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-xl bg-neutral-950/60 border border-neutral-900 text-neutral-400 hover:text-white transition-colors"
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
                          ? "bg-neutral-900/60 border border-neutral-900/80 text-neutral-200 rounded-tl-none font-medium"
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
              <div className="px-5 py-2 flex flex-wrap gap-1.5 border-t border-neutral-900/40 bg-neutral-950/20">
                {QUICK_PROMPTS.map((prompt, pIdx) => (
                  <button
                    key={pIdx}
                    onClick={() => handleSendMessage(prompt)}
                    className="text-[10px] sm:text-xs font-semibold px-3 py-1.5 rounded-full bg-neutral-900 border border-neutral-850/80 hover:border-violet-500/40 text-neutral-400 hover:text-white transition-all cursor-pointer"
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
              className="p-4 border-t border-neutral-900 flex items-center gap-2 bg-neutral-950/60"
            >
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-850/80 text-base sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-violet-500/60 transition-colors"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white transition-colors cursor-pointer shadow-sm shadow-violet-500/10"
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
