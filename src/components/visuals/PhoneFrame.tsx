import { cn } from "@/lib/utils";

/** Minimal device outline used by the hero and project covers. */
export function PhoneFrame({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative aspect-9/19 rounded-4xl border border-line-strong bg-bg p-1.25 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]",
        className,
      )}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[1.65rem] bg-surface">
        <div aria-hidden className="absolute left-1/2 top-2 z-10 h-3.5 w-[34%] -translate-x-1/2 rounded-full bg-bg" />
        <div className="flex h-full flex-col px-3 pb-3 pt-8">{children}</div>
      </div>
    </div>
  );
}

/** Skeleton text line. */
export function Line({ className }: { className?: string }) {
  return <span aria-hidden className={cn("block h-1.5 rounded-full bg-line-strong", className)} />;
}
