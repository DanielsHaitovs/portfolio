"use client";
import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      location.href = `mailto:${email}`;
    }
  };
  return (
    <div className="mail">
      <a href={`mailto:${email}`}><span>{email}</span></a>
      <button type="button" onClick={copy}>
        <span className="arr">→</span>
        <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
      </button>
    </div>
  );
}
