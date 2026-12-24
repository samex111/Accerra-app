"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/* If the browser blocks the clipboard, the citation is still on
   the page as plain text, ready to select. */
export function CopyCitation({ text }: { text: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 2500);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex h-9 cursor-pointer items-center gap-2 border border-ink px-3 text-[13px] font-medium transition-colors outline-none hover:bg-ink hover:text-paper focus-visible:ring-3 focus-visible:ring-ring/70"
    >
      {status === "copied" ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      <span aria-live="polite">
        {status === "copied" ? "Copied" : status === "failed" ? "Select the text to copy" : "Copy citation"}
      </span>
    </button>
  );
}
