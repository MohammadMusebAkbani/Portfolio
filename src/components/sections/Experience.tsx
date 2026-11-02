import { getPublishedExperience } from "@/data/experience";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";

export function Experience() {
  const entries = getPublishedExperience();
  if (entries.length === 0) return null;

  return (
    <section id="experience" aria-labelledby="experience-heading" className="border-t border-line py-20 md:py-28">
      <Container>
        <SectionHeading
          id="experience-heading"
          index="04"
          eyebrow="Experience"
          title="Where I've been building."
        />

        <ol className="mt-14 md:mt-16">
          {entries.map((entry, i) => {
            const current = entry.period.toLowerCase().includes("present");
            return (
              <li key={`${entry.company}-${entry.period}`}>
                <Reveal className="grid gap-4 border-t border-line py-8 md:grid-cols-12 md:gap-8 md:py-10">
                  <div className="md:col-span-3">
                    <p className="flex items-center gap-2 text-sm tabular-nums text-fg">
                      {current ? <span aria-hidden className="size-1.5 rounded-full bg-success" /> : null}
                      {entry.period}
                    </p>
                    {entry.mode ? <p className="mt-1 text-sm text-faint">{entry.mode}</p> : null}
                  </div>

                  <div className="md:col-span-9">
                    <h3 className="font-display text-xl font-medium tracking-[-0.015em] text-fg sm:text-2xl">
                      {entry.title}
                      <span className="text-muted"> · {entry.company}</span>
                    </h3>

                    <ul className="mt-4 max-w-[68ch] space-y-2.5">
                      {entry.responsibilities.map((item) => (
                        <li key={item} className="relative pl-5 text-[0.9375rem] leading-relaxed text-muted">
                          <span aria-hidden className="absolute left-0 top-[0.7em] h-px w-2.5 bg-line-strong" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    {entry.stack && entry.stack.length > 0 ? (
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {entry.stack.map((tech) => (
                          <Badge key={tech}>{tech}</Badge>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </Reveal>
                {i === entries.length - 1 ? <div className="border-t border-line" /> : null}
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
