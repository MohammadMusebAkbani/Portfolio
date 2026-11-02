import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { hasContent } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCover } from "./ProjectCover";
import { splitProjectName } from "./ProjectCard";

interface ProjectDetailsProps {
  project: Project;
  previous?: Project;
  next?: Project;
}

function Block({ index, title, children }: { index: number; title: string; children: React.ReactNode }) {
  return (
    <Reveal className="grid grid-cols-1 gap-4 border-t border-line py-10 sm:grid-cols-[3rem_minmax(0,1fr)]">
      <p className="text-xs tabular-nums text-faint sm:pt-1.5">{String(index).padStart(2, "0")}</p>
      <div className="min-w-0">
        <h2 className="font-display text-xl font-medium tracking-[-0.015em] text-fg sm:text-2xl">{title}</h2>
        <div className="mt-4">{children}</div>
      </div>
    </Reveal>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="relative max-w-[65ch] pl-5 leading-relaxed text-muted">
          <span aria-hidden className="absolute left-0 top-[0.72em] h-px w-2.5 bg-accent/70" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ProjectDetails({ project, previous, next }: ProjectDetailsProps) {
  const { title, subtitle } = splitProjectName(project.name);
  const links = project.links ?? [];
  const meta = [
    { term: "Category", value: project.category },
    { term: "Platform", value: project.platforms.join(" · ") },
    { term: "Involvement", value: project.involvement },
    { term: "Organisation", value: project.organization },
    { term: "Publisher", value: project.publisher !== project.organization ? project.publisher : undefined },
    { term: "Status", value: project.releaseStatus },
  ].filter((item): item is { term: string; value: string } => hasContent(item.value));

  // Build case-study blocks in the required order, skipping anything unconfirmed.
  const blocks: { title: string; content: React.ReactNode }[] = [];
  if (hasContent(project.overview)) {
    blocks.push({ title: "Overview", content: <p className="max-w-[65ch] leading-relaxed text-muted">{project.overview}</p> });
  }
  if (hasContent(project.purpose)) {
    blocks.push({ title: "Product purpose", content: <p className="max-w-[65ch] leading-relaxed text-muted">{project.purpose}</p> });
  }
  if (hasContent(project.role)) {
    blocks.push({ title: "My role", content: <p className="max-w-[65ch] text-lg leading-relaxed text-fg">{project.role}</p> });
  }
  if (project.contributions && hasContent(project.contributions)) {
    blocks.push({ title: "Technical contributions", content: <BulletList items={project.contributions} /> });
  }
  if (project.productFeatures && hasContent(project.productFeatures)) {
    blocks.push({
      title: "Product capabilities",
      content: (
        <>
          <p className="mb-5 text-sm text-faint">
            What the product offers, as publicly described{hasContent(project.contributions) ? "" : " — not a list of personal contributions"}.
          </p>
          <ul className="flex flex-wrap gap-2">
            {project.productFeatures.map((feature) => (
              <li key={feature}>
                <Badge className="px-3 py-2 text-sm text-fg/90">{feature}</Badge>
              </li>
            ))}
          </ul>
        </>
      ),
    });
  }
  if (project.stack && hasContent(project.stack)) {
    blocks.push({
      title: "Technology stack",
      content: (
        <ul className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li key={tech}>
              <Badge className="px-3 py-2 text-sm text-fg/90">{tech}</Badge>
            </li>
          ))}
        </ul>
      ),
    });
  }
  if (project.screenshots && hasContent(project.screenshots)) {
    blocks.push({
      title: "Screenshots",
      content: (
        <ul className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:scroll-px-0 sm:px-0">
          {project.screenshots.map((shot) => (
            <li key={shot.src} className="w-50 shrink-0 snap-start sm:w-55">
              <div className="overflow-hidden rounded-[1.75rem] border border-line-strong bg-bg p-1.25">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  sizes="220px"
                  className="h-auto w-full rounded-[1.4rem]"
                />
              </div>
            </li>
          ))}
        </ul>
      ),
    });
  }
  if (project.challenges && hasContent(project.challenges)) {
    blocks.push({
      title: "Challenges & solutions",
      content: (
        <dl className="space-y-6">
          {project.challenges.map((item) => (
            <div key={item.challenge} className="rounded-xl border border-line bg-surface p-5">
              <dt className="font-medium text-fg">{item.challenge}</dt>
              <dd className="mt-2 leading-relaxed text-muted">{item.solution}</dd>
            </div>
          ))}
        </dl>
      ),
    });
  }

  return (
    <article>
      <Container className="pt-8 sm:pt-12">
        <Link
          href="/#work"
          className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
        >
          <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" aria-hidden />
          All work
        </Link>

        <header className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-8">
            {project.icon ? (
              <Image
                src={project.icon}
                alt={`${title} app icon`}
                width={72}
                height={72}
                priority
                className="mb-6 size-16 rounded-[22%] ring-1 ring-line-strong sm:size-18"
              />
            ) : null}
            <p className="label">{project.category}</p>
            <h1 className="mt-5 font-display text-5xl font-medium leading-none tracking-[-0.035em] text-fg sm:text-7xl">
              {title}
            </h1>
            {subtitle ? <p className="mt-3 font-display text-xl text-muted sm:text-2xl">{subtitle}</p> : null}
            <p className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-muted">{project.summary}</p>
          </div>
          {links.length > 0 ? (
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              {links.map((link, i) => (
                <ButtonLink key={link.href} href={link.href} external variant={i === 0 ? "primary" : "secondary"}>
                  {link.label}
                  <ArrowUpRight className="size-4" aria-hidden />
                </ButtonLink>
              ))}
            </div>
          ) : null}
        </header>

        <ProjectCover
          project={project}
          size="lg"
          priority
          className="mt-12 aspect-4/3 rounded-xl border border-line sm:aspect-video lg:aspect-21/9"
        />
      </Container>

      <Container className="pb-20 pt-14 md:pb-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <dl className="border-t border-line">
                {meta.map((item) => (
                  <div key={item.term} className="flex justify-between gap-6 border-b border-line py-3.5 text-sm">
                    <dt className="text-faint">{item.term}</dt>
                    <dd className="text-right text-fg">{item.value}</dd>
                  </div>
                ))}
              </dl>

              {project.stats && project.stats.length > 0 ? (
                <dl
                  className={`mt-8 grid gap-px overflow-hidden rounded-xl border border-line bg-line ${project.stats.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}
                >
                  {project.stats.map((stat) => (
                    <div key={stat.label} className="bg-bg p-4">
                      <dt className="sr-only">{stat.label}</dt>
                      <dd>
                        <span className="block font-display text-2xl font-medium tracking-[-0.02em] text-fg">{stat.value}</span>
                        <span className="mt-1 block text-xs text-muted">{stat.label}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </div>
          </aside>

          <div className="min-w-0 lg:col-span-8">
            {blocks.map((block, i) => (
              <Block key={block.title} index={i + 1} title={block.title}>
                {block.content}
              </Block>
            ))}

            {links.length > 0 ? (
              <Block index={blocks.length + 1} title="Live application">
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
                      >
                        {link.label}
                        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                      </a>
                    </li>
                  ))}
                </ul>
              </Block>
            ) : null}
          </div>
        </div>

        <nav aria-label="More projects" className="mt-16 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
          {previous ? (
            <Link href={`/projects/${previous.slug}`} className="group bg-bg p-6 transition-colors hover:bg-surface">
              <span className="label flex items-center gap-2">
                <ArrowLeft className="size-3.5" aria-hidden /> Previous
              </span>
              <span className="mt-3 block font-display text-xl font-medium text-fg">{splitProjectName(previous.name).title}</span>
            </Link>
          ) : (
            <span className="hidden bg-bg sm:block" />
          )}
          {next ? (
            <Link href={`/projects/${next.slug}`} className="group bg-bg p-6 text-right transition-colors hover:bg-surface">
              <span className="label flex items-center justify-end gap-2">
                Next <ArrowRight className="size-3.5" aria-hidden />
              </span>
              <span className="mt-3 block font-display text-xl font-medium text-fg">{splitProjectName(next.name).title}</span>
            </Link>
          ) : (
            <span className="hidden bg-bg sm:block" />
          )}
        </nav>
      </Container>
    </article>
  );
}
