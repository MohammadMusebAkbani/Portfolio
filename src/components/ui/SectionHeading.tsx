import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  id?: string;
  className?: string;
}

/** Editorial section header: numbered eyebrow on the left, title on the right. */
export function SectionHeading({ index, eyebrow, title, description, id, className }: SectionHeadingProps) {
  return (
    <Reveal className={cn("grid gap-5 md:grid-cols-12 md:gap-8", className)}>
      <p className="label flex items-center gap-3 self-start md:col-span-3 md:pt-[1.1rem]">
        <span className="tabular-nums text-accent">{index}</span>
        <span aria-hidden className="h-px w-6 bg-line-strong" />
        <span>{eyebrow}</span>
      </p>
      <div className="md:col-span-9">
        <h2
          id={id}
          className="max-w-3xl text-balance font-display text-[2rem] font-medium leading-[1.08] tracking-tight text-fg sm:text-[2.6rem] lg:text-5xl"
        >
          {title}
        </h2>
        {description ? (
          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
            {description}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}
