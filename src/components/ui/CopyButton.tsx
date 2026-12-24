"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

type Status = "idle" | "copied" | "error";

export function CopyButton({ value, label, className }: { value: string; label: string; className?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2000);
  }

  const text = status === "copied" ? "Copied" : status === "error" ? "Copy failed" : "Copy";

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={status === "idle" ? label : text}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line-strong px-4 text-sm text-muted transition-colors duration-300 hover:border-muted hover:text-fg",
        status === "copied" && "border-success/50 text-success hover:text-success",
        className,
      )}
    >
      {status === "copied" ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
      <span aria-live="polite">{text}</span>
    </button>
  );
}
