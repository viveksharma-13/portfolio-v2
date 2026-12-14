"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import styles from "./Contact.module.css";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard blocked (permissions / insecure context): fall back to the mail client.
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <>
      <button type="button" className={styles.copy} onClick={copy}>
        {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        <span>{copied ? "Copied" : "Copy email"}</span>
      </button>
      <span role="status" aria-live="polite" className="visually-hidden">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </>
  );
}
