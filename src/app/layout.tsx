import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const title = `${site.name} — ${site.role}`;
const description = `${site.role} in ${site.location}. ${site.positioning} Python, FastAPI, Next.js, React, PostgreSQL, Celery, LLMs and RAG.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  applicationName: `${site.name} — Portfolio`,
  keywords: [
    "Vivek Sharma",
    "Full Stack Engineer",
    "AI Engineer",
    "Generative AI",
    "AI Automation",
    "RAG",
    "FastAPI",
    "Next.js",
    "React",
    "Python",
    "TypeScript",
    "Pune",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "/",
    siteName: `${site.name} — Portfolio`,
    title,
    description: site.positioning,
    firstName: "Vivek",
    lastName: "Sharma",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.positioning,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f1ea" },
    { media: "(prefers-color-scheme: dark)", color: "#12110f" },
  ],
  width: "device-width",
  initialScale: 1,
};

/**
 * Applies the saved or system theme before first paint, so there is no flash.
 * Kept tiny and dependency-free; ThemeToggle reads and writes the same key.
 */
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}})()`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  description: site.positioning,
  url: site.url,
  image: `${site.url}${site.portrait}`,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Pune", addressCountry: "IN" },
  sameAs: [site.github, site.linkedin],
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Pimpri Chinchwad College of Engineering" },
    { "@type": "CollegeOrUniversity", name: "MIT Academy of Engineering" },
  ],
  knowsAbout: ["Full-stack development", "Generative AI", "Retrieval-Augmented Generation", "AI agents", "Workflow automation", "Data engineering"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
