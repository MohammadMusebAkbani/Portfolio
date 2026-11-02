import Image from "next/image";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";
import { PhoneFrame } from "@/components/visuals/PhoneFrame";
import { CoverScreen } from "@/components/visuals/Screens";

interface ProjectCoverProps {
  project: Project;
  className?: string;
  /** Larger phone for wide/feature layouts. */
  size?: "md" | "lg";
  priority?: boolean;
}

/**
 * Card / hero visual for a project.
 * Shows the first approved screenshot when available, otherwise an abstract wireframe illustration.
 */
export function ProjectCover({ project, className, size = "md", priority = false }: ProjectCoverProps) {
  const screenshot = project.screenshots?.[0];

  return (
    <div
      className={cn(
        "dot-grid relative flex items-start justify-center overflow-hidden bg-surface-2/50 pt-8 sm:pt-10",
        className,
      )}
    >
      <div
        className={cn(
          "transition-transform duration-700 ease-out-soft group-hover:-translate-y-2",
          size === "lg" ? "w-[46%] max-w-57.5" : "w-[44%] max-w-50",
        )}
      >
        {screenshot ? (
          <div className="relative aspect-9/19 overflow-hidden rounded-4xl border border-line-strong bg-bg p-1.25">
            <Image
              src={screenshot.src}
              alt={screenshot.alt}
              width={screenshot.width}
              height={screenshot.height}
              priority={priority}
              sizes="(min-width: 1024px) 230px, 45vw"
              className="h-full w-full rounded-[1.65rem] object-cover object-top"
            />
          </div>
        ) : (
          <div role="img" aria-label={`Abstract interface illustration for ${project.name}`}>
            <PhoneFrame>
              <CoverScreen variant={project.cover} title={project.shortName} />
            </PhoneFrame>
          </div>
        )}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-t from-surface/90 to-transparent" />
    </div>
  );
}
