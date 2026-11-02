import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  { title: "Understand", body: "Understand requirements, existing code and the actual problem." },
  { title: "Architect", body: "Plan components, data flow, APIs and maintainable architecture." },
  { title: "Develop", body: "Build responsive interfaces and reliable application functionality." },
  { title: "Deliver", body: "Test, debug, optimise and prepare production releases." },
];

export function DevelopmentApproach() {
  return (
    <section id="approach" aria-labelledby="approach-heading" className="border-t border-line py-20 md:py-28">
      <Container>
        <SectionHeading
          id="approach-heading"
          index="05"
          eyebrow="Approach"
          title="A simple, dependable way of working."
        />

        <ol className="mt-14 grid sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="border-line sm:odd:border-r lg:border-r lg:last:border-r-0">
              <Reveal delay={i * 0.08} className="h-full border-t border-line-strong py-7 sm:px-6 lg:first:pl-0">
                <p className="font-display text-sm tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-display text-2xl sm:mt-8 font-medium tracking-[-0.02em] text-fg">{step.title}</h3>
                <p className="mt-3 max-w-[30ch] text-[0.9375rem] leading-relaxed text-muted">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
