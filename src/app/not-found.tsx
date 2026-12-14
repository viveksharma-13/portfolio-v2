import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Page not found — ${site.name}`,
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main id="main" className="container" style={{ minHeight: "100vh", display: "grid", alignContent: "center", gap: "1.5rem", paddingBlock: "4rem" }}>
      <p className="label">Error 404 — page not found</p>
      <h1 className="serif" style={{ fontSize: "var(--text-2xl)", maxWidth: "16ch" }}>
        This page isn&apos;t in the <em className="accent">notebook.</em>
      </h1>
      <p style={{ color: "var(--ink-2)", maxWidth: "48ch" }}>
        The link may be out of date. Everything lives on one page: work, experience and contact details.
      </p>
      <p style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
        <Link href="/" className="btn btn-primary">
          Back to the portfolio
        </Link>
        <a href={site.resume} download className="btn">
          Download résumé
        </a>
      </p>
    </main>
  );
}
