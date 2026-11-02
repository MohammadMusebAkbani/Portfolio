import { profile } from "@/data/profile";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { hasContent } from "@/lib/utils";

export function About() {
  const [lead, ...rest] = profile.about.paragraphs;

  const facts = [
    { term: "Based in", values: [profile.location] },
    { term: "Experience", values: profile.yearsOfExperience ? [`${profile.yearsOfExperience} years in software development`] : [] },
    { term: "Focus", values: ["React Native, frontend and API integration"] },
    { term: "Languages", values: profile.about.languages },
    { term: "Education", values: profile.about.education },
    { term: "Certifications", values: profile.about.certifications },
  ].filter((fact) => hasContent(fact.values));

  return (
    <section id="about" aria-labelledby="about-heading" className="border-t border-line py-20 md:py-28">
      <Container>
        <SectionHeading id="about-heading" index="03" eyebrow="About" title="Practical software, built to last." />

        <div className="mt-12 grid gap-12 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-7 md:col-start-4">
            {lead ? (
              <p className="text-pretty font-display text-xl leading-snug tracking-[-0.01em] text-fg sm:text-2xl">{lead}</p>
            ) : null}
            <div className="mt-6 space-y-5">
              {rest.map((paragraph) => (
                <p key={paragraph} className="max-w-[60ch] text-pretty leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="mt-12 border-t border-line">
              {facts.map((fact) => (
                <div key={fact.term} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <dt className="label pt-0.5">{fact.term}</dt>
                  <dd className="space-y-1 text-[0.9375rem] text-fg/90">
                    {fact.values.map((value) => (
                      <span key={value} className="block">
                        {value}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
