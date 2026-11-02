"use client";

import { Container } from "@/components/ui/Container";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Container className="flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="label">Something went wrong</p>
      <h1 className="mt-4 font-display text-4xl font-medium tracking-[-0.03em] text-fg">
        This page couldn&apos;t be displayed.
      </h1>
      <button
        type="button"
        onClick={reset}
        className="mt-8 inline-flex h-11 items-center rounded-full border border-line-strong px-5 text-sm font-medium text-fg transition-colors hover:border-muted hover:bg-surface"
      >
        Try again
      </button>
    </Container>
  );
}
