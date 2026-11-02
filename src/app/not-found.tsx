import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="label">404</p>
      <h1 className="mt-4 font-display text-4xl font-medium tracking-[-0.03em] text-fg sm:text-5xl">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-4 max-w-md text-muted">The link may be outdated, or the page may have moved.</p>
      <ButtonLink href="/" variant="secondary" className="mt-8">
        <ArrowLeft className="size-4" aria-hidden />
        Back to home
      </ButtonLink>
    </Container>
  );
}
