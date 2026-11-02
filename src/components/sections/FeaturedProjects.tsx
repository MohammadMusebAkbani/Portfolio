import type { Project } from "@/types";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { cn } from "@/lib/utils";

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;

  // With an even number of projects, the lead card spans the full row to keep the grid balanced.
  const leadSpans = projects.length % 2 === 1;

  return (
    <section id="work" aria-labelledby="work-heading" className="border-t border-line py-20 md:py-28">
      <Container>
        <SectionHeading
          id="work-heading"
          index="01"
          eyebrow="Selected work"
          title="Production applications"
          description="A selection of real-world mobile applications across education, healthcare, entertainment and enterprise management."
        />

        <ul className="mt-14 grid gap-5 md:mt-16 md:grid-cols-2">
          {projects.map((project, index) => {
            const featured = index === 0 && leadSpans;
            return (
              <li key={project.slug} className={cn(featured && "md:col-span-2")}>
                <Reveal className="h-full" delay={featured ? 0 : (index % 2) * 0.08}>
                  <ProjectCard project={project} index={index} featured={featured} />
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
