import { FileText, MapPin, Paperclip, Play } from "lucide-react";
import type { CoverVariant } from "@/types";
import { cn } from "@/lib/utils";
import { Line } from "./PhoneFrame";

/*
 * Abstract wireframe screens. These are deliberately schematic illustrations of each
 * product type — not screenshots — and contain no data or metrics.
 */

function AppBar({ title }: { title: string }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <span className="truncate font-display text-[10px] font-medium tracking-tight text-fg">{title}</span>
      <span className="size-4 shrink-0 rounded-full border border-line-strong bg-surface-2" />
    </div>
  );
}

function AcademicScreen({ title }: { title: string }) {
  return (
    <>
      <AppBar title={title} />
      <div className="rounded-lg border border-line bg-surface-2 p-2.5">
        <Line className="w-1/3 bg-accent/60" />
        <Line className="mt-2 w-4/5" />
        <Line className="mt-1.5 w-3/5" />
      </div>
      <div className="mt-2.5 grid grid-cols-3 gap-1.5">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="flex flex-col items-center gap-1.5 rounded-md border border-line bg-surface-2/60 py-2">
            <span className={cn("size-3 rounded-sm", i === 0 ? "bg-accent/70" : "bg-line-strong")} />
            <Line className="h-1 w-3/5" />
          </div>
        ))}
      </div>
      <div className="mt-2.5 space-y-1.5">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-2 rounded-md border border-line px-2 py-1.5">
            <span className="size-3 shrink-0 rounded-full bg-line-strong" />
            <div className="flex-1 space-y-1">
              <Line className="w-3/4" />
              <Line className="h-1 w-1/2 bg-line" />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function QuizScreen({ title }: { title: string }) {
  return (
    <>
      <AppBar title={title} />
      <div className="flex gap-1">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className={cn("h-1 flex-1 rounded-full", i < 2 ? "bg-accent/70" : "bg-line-strong")} />
        ))}
      </div>
      <div className="mt-4 space-y-1.5">
        <Line className="h-2 w-full bg-line-strong" />
        <Line className="h-2 w-2/3 bg-line-strong" />
      </div>
      <div className="mt-4 space-y-1.5">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={cn(
              "flex items-center gap-2 rounded-md border px-2 py-2",
              i === 1 ? "border-accent/60 bg-accent/10" : "border-line",
            )}
          >
            <span className={cn("size-2.5 shrink-0 rounded-full border", i === 1 ? "border-accent bg-accent" : "border-line-strong")} />
            <Line className={cn(i % 2 ? "w-1/2" : "w-2/3")} />
          </div>
        ))}
      </div>
      <div className="mt-auto h-6 rounded-md bg-fg/90" />
    </>
  );
}

function MediaScreen({ title }: { title: string }) {
  return (
    <>
      <AppBar title={title} />
      <div className="relative flex aspect-video items-center justify-center rounded-lg border border-line bg-surface-2">
        <span className="flex size-6 items-center justify-center rounded-full bg-fg/90">
          <Play className="size-3 translate-x-px fill-bg text-bg" aria-hidden />
        </span>
        <span className="absolute inset-x-2 bottom-1.5 h-0.5 rounded-full bg-line-strong">
          <span className="block h-full w-2/5 rounded-full bg-accent" />
        </span>
      </div>
      <Line className="mt-3 w-1/2" />
      <div className="mt-2 grid grid-cols-3 gap-1.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="aspect-2/3 rounded-md border border-line bg-surface-2" />
        ))}
      </div>
      <Line className="mt-3 w-2/5" />
      <div className="mt-2 grid grid-cols-3 gap-1.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="aspect-2/3 rounded-md border border-line bg-surface-2/60" />
        ))}
      </div>
    </>
  );
}

function HealthScreen({ title }: { title: string }) {
  return (
    <>
      <AppBar title={title} />
      <div className="flex flex-1 flex-col gap-2">
        <div className="max-w-[78%] space-y-1 rounded-lg rounded-tl-sm border border-line bg-surface-2 p-2">
          <Line className="w-full" />
          <Line className="w-2/3" />
        </div>
        <div className="ml-auto max-w-[78%] space-y-1 rounded-lg rounded-tr-sm bg-accent/15 p-2">
          <Line className="w-full bg-accent/40" />
          <Line className="w-1/2 bg-accent/40" />
        </div>
        <div className="ml-auto flex w-[78%] items-center gap-2 rounded-lg rounded-tr-sm border border-accent/30 bg-accent/10 p-2">
          <FileText className="size-3.5 shrink-0 text-accent" aria-hidden />
          <div className="flex-1 space-y-1">
            <Line className="w-4/5 bg-accent/40" />
            <Line className="h-1 w-1/3 bg-accent/25" />
          </div>
        </div>
        <div className="max-w-[70%] space-y-1 rounded-lg rounded-tl-sm border border-line bg-surface-2 p-2">
          <Line className="w-full" />
          <Line className="w-3/4" />
          <Line className="w-1/3" />
        </div>
      </div>
      <div className="mt-2 flex items-center gap-2 rounded-full border border-line px-2.5 py-1.5">
        <Paperclip className="size-3 text-faint" aria-hidden />
        <Line className="h-1 flex-1 bg-line" />
        <span className="size-3.5 rounded-full bg-accent/70" />
      </div>
    </>
  );
}

function MapScreen({ title }: { title: string }) {
  return (
    <>
      <AppBar title={title} />
      <div
        className="relative flex-1 overflow-hidden rounded-lg border border-line bg-surface-2"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      >
        <span className="absolute left-[-10%] top-[38%] h-2 w-[130%] -rotate-12 bg-line-strong/70" />
        <span className="absolute left-[55%] top-[-10%] h-[130%] w-1.5 rotate-6 bg-line-strong/50" />
        <span className="absolute left-1/2 top-1/2 aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-accent/70 bg-accent/10" />
        <span className="absolute left-1/2 top-1/2 flex size-5 -translate-x-1/2 -translate-y-full items-center justify-center">
          <MapPin className="size-5 fill-accent/30 text-accent" aria-hidden />
        </span>
      </div>
      <div className="mt-2 rounded-lg border border-line bg-surface-2 p-2">
        <Line className="w-1/2" />
        <Line className="mt-1.5 h-1 w-1/3 bg-line" />
        <div className="mt-2 h-5 rounded-md bg-success/80" />
      </div>
    </>
  );
}

function RoomsScreen({ title }: { title: string }) {
  const filled = new Set([0, 1, 3, 4, 5, 8, 9, 10, 13, 15]);
  return (
    <>
      <AppBar title={title} />
      <div className="flex gap-1.5">
        {["w-10", "w-8", "w-9"].map((w, i) => (
          <span key={i} className={cn("h-4 rounded-full border", w, i === 0 ? "border-accent/60 bg-accent/15" : "border-line")} />
        ))}
      </div>
      <div className="mt-3 grid grid-cols-4 gap-1.5">
        {Array.from({ length: 16 }, (_, i) => (
          <span
            key={i}
            className={cn("aspect-square rounded-[5px] border", filled.has(i) ? "border-accent/40 bg-accent/25" : "border-line bg-surface-2")}
          />
        ))}
      </div>
      <div className="mt-3 space-y-1.5">
        {[0, 1].map((i) => (
          <div key={i} className="flex items-center gap-2 rounded-md border border-line px-2 py-1.5">
            <span className="size-3 shrink-0 rounded-full bg-line-strong" />
            <Line className="flex-1" />
            <span className={cn("h-2 w-6 rounded-full", i === 0 ? "bg-success/60" : "bg-line-strong")} />
          </div>
        ))}
      </div>
    </>
  );
}

export function CoverScreen({ variant, title }: { variant: CoverVariant; title: string }) {
  switch (variant) {
    case "academic":
      return <AcademicScreen title={title} />;
    case "quiz":
      return <QuizScreen title={title} />;
    case "media":
      return <MediaScreen title={title} />;
    case "health":
      return <HealthScreen title={title} />;
    case "map":
      return <MapScreen title={title} />;
    case "rooms":
      return <RoomsScreen title={title} />;
  }
}
