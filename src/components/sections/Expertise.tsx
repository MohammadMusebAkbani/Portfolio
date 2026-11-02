import { currentlyLearning, skillCategories } from "@/data/skills";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-heading" className="border-t border-line py-20 md:py-28">
      <Container>
        <SectionHeading
          id="expertise-heading"
          index="02"
          eyebrow="Expertise"
          title="Tools I use to ship reliable products."
          description="From the mobile client to the API and data layer — the technologies behind my day-to-day work."
        />

        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
          {skillCategories.map((category, i) => (
            <Reveal key={category.title} delay={(i % 3) * 0.06}>
              <h3 className="flex items-baseline gap-3 border-b border-line-strong pb-3 font-display text-lg font-medium tracking-[-0.01em] text-fg">
                <span className="text-xs tabular-nums text-faint">{String(i + 1).padStart(2, "0")}</span>
                {category.title}
              </h3>
              <ul className="flex flex-wrap gap-2 pt-4 sm:block sm:pt-0">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-line bg-surface px-2.5 py-1.5 text-sm text-muted sm:rounded-none sm:border-0 sm:border-b sm:bg-transparent sm:px-0 sm:py-2.5 sm:text-[0.9375rem]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {currentlyLearning.length > 0 ? (
          <Reveal className="mt-14 flex flex-col gap-3 rounded-xl border border-dashed border-line-strong px-5 py-5 sm:flex-row sm:items-center sm:gap-6 sm:px-6">
            <p className="label shrink-0">Currently learning</p>
            <p className="text-sm text-muted">
              {currentlyLearning.join(" · ")}
              <span className="text-faint"> — exploring, not yet used in production.</span>
            </p>
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
