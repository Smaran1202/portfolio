import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ChatProvider } from "@/components/ChatProvider";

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

// viewport-fit=cover exposes env(safe-area-inset-*) for the floating chat button.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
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
      "https://www.linkedin.com/in/smaran-pidathala/"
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
      "PyTorch"
    ]
  }
};

// Dark is the default theme (no class needed). Runs before hydration so a
// stored "light" preference applies immediately, with no flash of dark-then-light.
const noFlashThemeScript = `
(function() {
  try {
    if (localStorage.getItem('theme') === 'light') {
      document.documentElement.classList.add('light');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script dangerouslySetInnerHTML={{ __html: noFlashThemeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <ChatProvider>{children}</ChatProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
