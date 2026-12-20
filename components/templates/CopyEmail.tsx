"use client";

import { useState } from "react";

/** A command chip whose copy key really copies. */
export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return (
    <div className="cmd">
      <code><span className="prompt" aria-hidden="true">$ mail</span><a href={`mailto:${email}`} style={{ color: "inherit" }}>{email}</a></code>
      <button className="copy" type="button" onClick={copy} aria-live="polite">{copied ? "Copied" : "Copy"}</button>
    </div>
  );
}
