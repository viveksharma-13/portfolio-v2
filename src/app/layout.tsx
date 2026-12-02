import type { Metadata, Viewport } from "next";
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
  title: "Vivek Sharma — Full Stack Engineer · AI Engineer · Generative AI · AI Automation",
  description: "Building practical software: full-stack applications, LLM-powered systems with RAG and agentic workflows, automation platforms, and distributed data pipelines.",
  keywords: ["Full Stack Engineer", "AI Engineer", "Generative AI", "AI Automation", "React", "Next.js", "FastAPI", "Python", "TypeScript", "Portfolio"],
  authors: [{ name: "Vivek Sharma" }],
  creator: "Vivek Sharma",
  publisher: "Vivek Sharma",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://viveksharma.dev",
    title: "Vivek Sharma — Full Stack Engineer · AI Engineer · Generative AI · AI Automation",
    description: "Building practical software: full-stack applications, LLM-powered systems with RAG and agentic workflows, automation platforms, and distributed data pipelines.",
    siteName: "Vivek Sharma Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vivek Sharma — Full Stack Engineer · AI Engineer · Generative AI · AI Automation",
    description: "Building practical software: full-stack applications, LLM-powered systems with RAG and agentic workflows, automation platforms, and distributed data pipelines.",
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#030712" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col bg-zinc-950 dark:bg-white text-zinc-100 dark:text-zinc-900">
        {children}
      </body>
    </html>
  );
}