"use client";

import { useState } from "react";
import { EMAIL } from "@/lib/site";

export default function CopyEmail() {
  const [label, setLabel] = useState("Copy email address");

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setLabel("Copied!");
      setTimeout(() => setLabel("Copy email address"), 1800);
    } catch {
      setLabel(EMAIL);
    }
  }

  return (
    <button className="clink" type="button" onClick={copy}>
      <i><svg><use href="#i-copy" /></svg></i>
      <span><small>Quick copy</small><span aria-live="polite">{label}</span></span>
    </button>
  );
}
