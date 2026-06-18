import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Siva Sai Smaran | Building AI Agents, RAG Systems & Production-Ready AI Applications",
    template: "%s | Siva Sai Smaran"
  },
  description: "AI Engineer and Full-Stack Developer building intelligent agents, multi-agent workspaces, and production-ready RAG architectures.",
  keywords: [
    "Siva Sai Smaran",
    "Smaran1202",
    "AI Engineer",
    "AI Agent Developer",
    "RAG Systems Engineer",
    "Full-Stack Developer",
    "LangGraph",
    "FastAPI Developer",
    "Next.js Developer",
    "Generative AI Engineer",
    "Vector Database Expert",
    "Qdrant",
    "ChromaDB",
    "VIT-AP University Portfolio"
  ],
  authors: [{ name: "Siva Sai Smaran" }],
  creator: "Siva Sai Smaran",
  metadataBase: new URL("https://smaran.dev"), // Canonical meta base url
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://smaran.dev",
    title: "Siva Sai Smaran | Building AI Agents, RAG Systems & Production-Ready AI Applications",
    description: "AI Engineer and Full-Stack Developer building intelligent agents, multi-agent workspaces, and production-ready RAG architectures.",
    siteName: "Siva Sai Smaran Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Siva Sai Smaran Portfolio",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Siva Sai Smaran | Building AI Agents, RAG Systems & Production-Ready AI Applications",
    description: "AI Engineer and Full-Stack Developer building intelligent agents, multi-agent workspaces, and production-ready RAG architectures.",
    images: ["/og-image.png"],
    creator: "@smaran1202",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "mainEntity": {
    "@type": "Person",
    "name": "Siva Sai Smaran",
    "alternateName": "Smaran1202",
    "jobTitle": "AI Engineer & Full-Stack Developer",
    "description": "AI Engineer and Full-Stack Developer building intelligent agents, multi-agent workspaces, and production-ready RAG architectures.",
    "url": "https://smaran.dev",
    "sameAs": [
      "https://github.com/Smaran1202",
      "https://www.linkedin.com/in/smaran-pidathala-9756b527b/"
    ],
    "knowsAbout": [
      "AI Agents",
      "Retrieval-Augmented Generation (RAG)",
      "Multi-Agent Systems",
      "LangGraph",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Vector Databases",
      "Qdrant",
      "ChromaDB",
      "FAISS"
    ]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
