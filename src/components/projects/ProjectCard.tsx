import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/types";
import { cn, hasContent } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { ProjectCover } from "./ProjectCover";

/** Splits "MUDU – My University Digital Universe" into a title and subtitle. */
export function splitProjectName(name: string): { title: string; subtitle?: string } {
  const [title, ...rest] = name.split(" – ");
  return { title: title ?? name, subtitle: rest.length ? rest.join(" – ") : undefined };
}

interface ProjectCardProps {
  project: Project;
  index: number;
  featured?: boolean;
}

export function ProjectCard({ project, index, featured = false }: ProjectCardProps) {
  const { title, subtitle } = splitProjectName(project.name);
  const stack = project.stack ?? [];
  const visibleStack = stack.slice(0, 4);
  const extra = stack.length - visibleStack.length;
  // Featured card has room for every figure; regular cards show the first only.
  const stats = (project.stats ?? []).slice(0, featured ? undefined : 1);

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors duration-500 hover:border-line-strong",
        featured && "lg:flex-row-reverse",
      )}
    >
      <ProjectCover
        project={project}
        size={featured ? "lg" : "md"}
        priority={featured}
        className={cn(
          "border-b border-line",
          featured ? "aspect-16/10 md:aspect-21/9 lg:aspect-auto lg:w-1/2 lg:border-b-0 lg:border-l" : "aspect-16/11",
        )}
      />

      <div className={cn("flex flex-1 flex-col p-6 sm:p-7", featured && "lg:justify-center lg:p-10")}>
        <div className="flex items-center justify-between gap-4">
          <p className="label">
            <span className="tabular-nums text-accent">{String(index + 1).padStart(2, "0")}</span>
            <span className="mx-2 text-line-strong">/</span>
            {project.category}
          </p>
        </div>

        <div className="mt-5 flex items-center gap-3.5">
          {project.icon ? (
            <Image
              src={project.icon}
              alt=""
              width={featured ? 48 : 40}
              height={featured ? 48 : 40}
              className={cn("shrink-0 rounded-[22%] ring-1 ring-line-strong", featured ? "size-12" : "size-10")}
            />
          ) : null}
          <h3 className={cn("font-display font-medium tracking-tight text-fg", featured ? "text-3xl sm:text-4xl" : "text-2xl")}>
            <Link
              href={`/projects/${project.slug}`}
              className="after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:outline-none"
            >
              {title}
            </Link>
          </h3>
        </div>
        {subtitle ? <p className="mt-1 text-sm text-muted">{subtitle}</p> : null}
        {project.involvement ? (
          <p className="mt-3 inline-flex w-fit items-center gap-2 text-xs font-medium text-accent">
            <span aria-hidden className="size-1 rounded-full bg-accent" />
            {project.involvement}
          </p>
        ) : null}

        <p className={cn("mt-4 text-pretty leading-relaxed text-muted", featured ? "max-w-md text-base" : "text-[0.9375rem]")}>
          {project.summary}
        </p>

        {stats.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
            {stats.map((stat) => (
              <li key={stat.label}>
                <span className="font-medium text-success">{stat.value}</span> {stat.label}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto pt-6">
          <div className="flex flex-wrap gap-1.5">
            {hasContent(visibleStack)
              ? visibleStack.map((item) => <Badge key={item}>{item}</Badge>)
              : project.platforms.map((platform) => <Badge key={platform}>{platform}</Badge>)}
            {extra > 0 ? <Badge>+{extra}</Badge> : null}
          </div>

          <p className="mt-6 flex items-center gap-2 border-t border-line pt-5 text-sm font-medium text-fg">
            View case study
            <ArrowRight className="size-4 text-muted transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-accent" aria-hidden />
          </p>
        </div>
      </div>

      {/* Focus ring for the stretched link */}
      <span aria-hidden className="pointer-events-none absolute inset-0 rounded-xl ring-2 ring-accent opacity-0 transition-opacity group-has-focus-visible:opacity-100" />
    </article>
  );
}
