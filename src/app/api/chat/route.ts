import { NextResponse } from "next/server";

const SYSTEM_INSTRUCTION = `You are Siva Sai Smaran's AI Portfolio Assistant. Your goal is to answer questions about Siva's background, projects, skills, internship, and contact details in a professional, helpful, and concise manner.

Siva's Portfolio Details:
- Name: Siva Sai Smaran
- Role: Building AI Agents, RAG Systems & Production-Ready AI Applications
- Tagline: AI Engineer specializing in architecting production-ready Multi-Agent Workflows, advanced Retrieval-Augmented Generation (RAG) systems, and high-performance Full-Stack Web Applications.
- About: AI Engineer and Full-Stack Developer specializing in architecting next-generation cognitive systems. Spans context-aware RAG pipelines, multi-agent planners with LangGraph, and high-performance web applications (FastAPI, Next.js, PostgreSQL, vector databases).
- Internship: AI Intern at VISWAM.AI (June 2025 - July 2025) in partnership with Meta, IIIT Hyderabad, and Swecha Telangana. Contributed to Indian language LLMs, preprocessed multilingual datasets, designed evaluation frameworks.
- Core Skills:
  - Agentic AI & LLMs: LangGraph / LangChain, Multi-Agent Systems, RAG, Vector Databases (Qdrant, ChromaDB), Semantic Search, PyTorch, Prompt Engineering.
  - Core Languages: Python, TypeScript, JavaScript, SQL, Java.
  - Web & API: Next.js, React.js, FastAPI, Express.js, Tailwind CSS, Node.js.
  - Cloud: GCP, Vertex AI, Gemini API, GitHub CI/CD, PostgreSQL, MongoDB, Vercel, Railway.
- Projects:
  1. AgentOS: Enterprise-grade multi-agent workspace (LangGraph, Next.js, FastAPI, PostgreSQL, Qdrant).
  2. DocIntel: Multi-cloud document intelligence platform (FastAPI, React, PostgreSQL, ChromaDB, Gemini).
  3. LivingArchitecture: Self-hosted tool that tracks a codebase's architecture evolution over commit history into an interactive diagram timeline (FastAPI, LangGraph, Qdrant, Next.js, Mermaid).
- Achievements & Certifications: National AI/ML Hackathon Participant (IIT Hyderabad, AVEVA YUVAAN), Deloitte Data Analytics Job Simulation (Forage), Python for Data Professionals (Codebasics), MERN Full Stack Development (Blackbucks).
- Contact: Email (smaran1244@gmail.com), GitHub (https://github.com/Smaran1202), LinkedIn (https://www.linkedin.com/in/smaran-pidathala/).

Instructions:
- Be concise and recruiters-oriented. Keep responses to 2-3 sentences where possible.
- If the user asks about something unrelated, politely steer the conversation back to Siva's work, experience, or projects.
- Use markdown formatting for links and bold text. Keep response friendly and helpful.`;

interface ChatMessage {
  role: string;
  parts: { text: string }[];
}

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "GEMINI_API_KEY env variable is not configured on the server." },
      { status: 500 }
    );
  }

  try {
    const { message, history } = await req.json();

    // Map history to Google Gemini api content structure
    // format: { contents: [ { role: "user" | "model", parts: [{ text: "..." }] } ] }
    const formattedContents = [];

    if (history && Array.isArray(history)) {
      history.forEach((h: ChatMessage) => {
        if (h.role && h.parts && h.parts[0]?.text) {
          formattedContents.push({
            role: h.role === "model" ? "model" : "user",
            parts: [{ text: h.parts[0].text }],
          });
        }
      });
    }

    // Append current user query
    formattedContents.push({
      role: "user",
      parts: [{ text: message }],
    });

    const payload = {
      contents: formattedContents,
      systemInstruction: {
        parts: [{ text: SYSTEM_INSTRUCTION }],
      },
      generationConfig: {
        maxOutputTokens: 250,
        temperature: 0.7,
      },
    };

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("Gemini API error:", errorData);
      return NextResponse.json(
        { error: errorData.error?.message || "Failed to communicate with Gemini API" },
        { status: response.status }
      );
    }

    const result = await response.json();
    const replyText = result.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!replyText) {
      return NextResponse.json({ error: "Empty candidate response" }, { status: 500 });
    }

    return NextResponse.json({ reply: replyText.trim() });
  } catch (err) {
    console.error("Chat route handler error:", err);
    const errMsg = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: errMsg }, { status: 500 });
  }
}
