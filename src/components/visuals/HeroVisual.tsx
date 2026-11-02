"use client";

import { motion } from "motion/react";
import { PhoneFrame, Line } from "./PhoneFrame";
import { cn } from "@/lib/utils";

const layers = [
  { name: "Mobile client", detail: "iOS · Android · React Native" },
  { name: "Interface", detail: "React · Next.js · TypeScript" },
  { name: "API layer", detail: "REST · Auth · Integrations" },
  { name: "Data & services", detail: "Firebase · Supabase · PostgreSQL" },
];

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Restrained hero composition: a schematic app screen beside a layered
 * architecture diagram. Purely illustrative — no data, no metrics.
 */
export function HeroVisual() {
  return (
    <div aria-hidden className="relative mx-auto h-135 w-full max-w-125 select-none">
      <div className="dot-grid absolute inset-6 rounded-[28px] border border-line/70 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_80%)]" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.25, ease }}
        className="absolute right-6 top-4 w-59"
      >
        <PhoneFrame>
          <div className="mb-4 flex items-center justify-between">
            <div className="space-y-1.5">
              <Line className="h-1 w-10 bg-line" />
              <Line className="h-2 w-20 bg-fg/70" />
            </div>
            <span className="size-6 rounded-full border border-line-strong bg-surface-2" />
          </div>

          <div className="flex rounded-full border border-line p-0.5">
            <span className="h-5 flex-1 rounded-full bg-surface-2" />
            <span className="h-5 flex-1" />
            <span className="h-5 flex-1" />
          </div>

          <div className="mt-3 rounded-xl border border-line bg-surface-2 p-3">
            <div className="flex items-center gap-2">
              <span className="size-7 rounded-lg bg-accent/20 ring-1 ring-accent/40" />
              <div className="flex-1 space-y-1.5">
                <Line className="w-3/4" />
                <Line className="h-1 w-1/2 bg-line" />
              </div>
            </div>
            <div className="mt-3 h-1 rounded-full bg-line">
              <div className="h-full w-3/5 rounded-full bg-accent/70" />
            </div>
          </div>

          <div className="mt-3 space-y-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-2.5 rounded-lg border border-line px-2.5 py-2">
                <span className="size-5 shrink-0 rounded-md bg-line-strong" />
                <div className="flex-1 space-y-1.5">
                  <Line className={cn(i % 2 ? "w-2/3" : "w-4/5")} />
                  <Line className="h-1 w-1/3 bg-line" />
                </div>
                <span className={cn("size-1.5 rounded-full", i === 0 ? "bg-success" : "bg-line-strong")} />
              </div>
            ))}
          </div>

          <div className="mt-auto flex items-center justify-around border-t border-line pt-2.5">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={cn("size-1.5 rounded-full", i === 0 ? "bg-accent" : "bg-line-strong")} />
            ))}
          </div>
        </PhoneFrame>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.45, ease }}
        className="absolute bottom-6 left-0 w-67 rounded-2xl border border-line bg-surface/95 p-4 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur"
      >
        <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.12em] text-faint">Product stack</p>
        <ol className="relative">
          <span className="absolute bottom-3 left-1.25 top-3 w-px bg-line-strong" />
          {layers.map((layer, i) => (
            <li key={layer.name} className="relative flex items-start gap-3 py-1.5">
              <span
                className={cn(
                  "relative mt-1.25 size-2.75 shrink-0 rounded-full border bg-surface",
                  i === 0 ? "border-accent" : "border-line-strong",
                )}
              >
                {i === 0 ? <span className="absolute inset-0.5 rounded-full bg-accent" /> : null}
              </span>
              <span>
                <span className="block text-[13px] font-medium text-fg">{layer.name}</span>
                <span className="block text-[11px] text-muted">{layer.detail}</span>
              </span>
            </li>
          ))}
        </ol>
      </motion.div>
    </div>
  );
}
