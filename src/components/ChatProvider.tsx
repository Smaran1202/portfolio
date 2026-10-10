"use client";

import React, { createContext, useContext, useRef, useState } from "react";

export interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

interface ChatContextValue {
  messages: Message[];
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  sendMessage: (text: string) => void;
}

const ChatContext = createContext<ChatContextValue | null>(null);

// Local Rule-Based Fallback Engine — used when the Gemini-backed /api/chat route
// isn't configured or fails, so the assistant still answers sensibly offline.
function localFallbackReply(userText: string): string {
  const text = userText.toLowerCase().trim();

  if (text.includes("docintel")) {
    return `**DocIntel** is Siva's full-stack multi-cloud AI document intelligence platform built with **FastAPI, React, PostgreSQL, ChromaDB, and Google Gemini**.

It supports PDF, DOCX, and image-based document analysis, context-aware Q&A, automated summaries, risk extraction, and JWT auth. Check out the demo here: [DocIntel Demo](https://doc-intel-olive.vercel.app/)`;
  }
  if (text.includes("agentos") || text.includes("agent os")) {
    return `**AgentOS** is an enterprise-grade multi-agent AI workspace built with **Next.js, TypeScript, FastAPI, Gemini, Qdrant Cloud, and LangGraph**.

It coordinates multiple agents (Planner, Research, and Report) to analyze documents and GitHub repos. Check out the demo here: [AgentOS Demo](https://agent-os-seven-theta.vercel.app/)`;
  }
  if (text.includes("livingarchitecture") || text.includes("living architecture")) {
    return `**LivingArchitecture** is a self-hosted tool Siva built with **FastAPI, LangGraph, Qdrant, Next.js, and Mermaid** that tracks how a codebase's architecture evolves over time.

It ingests commit history, uses a LangGraph agent to classify changes as structural or cosmetic, and generates an interactive timeline of architecture diagrams. Check it out on [GitHub](https://github.com/Smaran1202/LivingArchitecture).`;
  }
  if (text.includes("projects") || text.includes("stuff i built")) {
    return `Siva has built several high-performance AI projects:
1. **AgentOS** (Multi-agent workspace)
2. **DocIntel** (Multi-cloud document analysis)
3. **LivingArchitecture** (Codebase architecture evolution tracker)

Which one would you like to hear more about?`;
  }
  if (text.includes("achievement") || text.includes("certification") || text.includes("hackathon")) {
    return `Siva's achievements & certifications include:
- **National AI/ML Hackathon Participant** — IIT Hyderabad, AVEVA (YUVAAN)
- **Deloitte Data Analytics Job Simulation** — Forage
- **Python for Data Professionals** — Codebasics
- **MERN Full Stack Development** — Blackbucks`;
  }
  if (text.includes("skill") || text.includes("tech") || text.includes("stack")) {
    return `Siva specializes in AI/Machine Learning & Web Engineering:
- **AI/ML**: Generative AI, LLMs, RAG, AI Agents, Vector Databases (Qdrant, ChromaDB), LangGraph, PyTorch.
- **Frameworks**: React.js, Next.js, Node.js, FastAPI.
- **Languages**: Python, Java, SQL, TypeScript.
- **Databases**: PostgreSQL, MongoDB.`;
  }
  if (text.includes("contact") || text.includes("email") || text.includes("reach")) {
    return `You can reach out to Siva through the following channels:
- 📧 **Email**: smaran1244@gmail.com
- 💼 **LinkedIn**: [Siva Sai Smaran](https://www.linkedin.com/in/smaran-pidathala/)
- 💻 **GitHub**: [github.com/Smaran1202](https://github.com/Smaran1202)

Feel free to send a message via the Contact Form section on this page!`;
  }
  if (text.includes("intern") || text.includes("experience") || text.includes("job")) {
    return `Siva interned at **VISWAM.AI** (in partnership with Meta, IIIT Hyderabad, and Swecha Telangana) from June to July 2025.

He contributed to multilingual AI initiatives, dataset preprocessing, prompt engineering, and model evaluation to enhance Indian language Large Language Models (LLMs).`;
  }
  if (text.includes("education") || text.includes("university") || text.includes("gpa")) {
    return `Siva is pursuing a **B-Tech in Computer Science** at **VIT-AP University** (expected graduation May 2027) with a current **CGPA of 8.36/10**.`;
  }
  return `Hi! I'm Siva's AI Assistant. Ask me about his projects (**DocIntel**, **AgentOS**, **LivingArchitecture**), his technical **skills**, his **internship** at VISWAM.AI, his **achievements**, or how to **contact** him!`;
}

export function ChatProvider({ children }: { children: React.ReactNode }) {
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

  const appendBotMessage = (text: string) => {
    setMessages((prev) => [
      ...prev,
      { id: `bot-msg-${++messageIdRef.current}`, text, sender: "bot", timestamp: new Date() },
    ]);
  };

  const handleBotResponse = async (userText: string, historySoFar: Message[]) => {
    try {
      const chatHistory = historySoFar.map((msg) => ({
        role: msg.sender === "bot" ? "model" : "user",
        parts: [{ text: msg.text }],
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userText, history: chatHistory }),
      });

      if (!response.ok) throw new Error("Gemini API backend error");

      const data = await response.json();
      if (data.reply) {
        appendBotMessage(data.reply);
      } else {
        throw new Error("Invalid response schema");
      }
    } catch {
      console.warn("Gemini API not configured or failed on server. Falling back to local rules engine.");
      setTimeout(() => appendBotMessage(localFallbackReply(userText)), 700);
    }
  };

  const sendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: `user-msg-${++messageIdRef.current}`,
      text: textToSend,
      sender: "user",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    handleBotResponse(textToSend, messages);
  };

  return (
    <ChatContext.Provider value={{ messages, isOpen, setIsOpen, sendMessage }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error("useChat must be used within ChatProvider");
  return ctx;
}
