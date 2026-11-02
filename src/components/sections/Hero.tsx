"use client";

import { motion } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Download, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { StatusDot } from "@/components/ui/Badge";
import { HeroVisual } from "@/components/visuals/HeroVisual";

const ease = [0.22, 1, 0.36, 1] as const;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

interface HeroProps {
  projectCount: number;
  /** Only provided when the résumé file exists. */
  resumeUrl: string | null;
}

export function Hero({ projectCount, resumeUrl }: HeroProps) {
  const facts = [
    profile.yearsOfExperience
      ? { value: `${profile.yearsOfExperience} years`, label: "building and maintaining production apps" }
      : null,
    projectCount > 0
      ? { value: `${projectCount} apps`, label: "across education, healthcare, entertainment and enterprise" }
      : null,
    { value: "iOS & Android", label: "cross-platform delivery from a single codebase" },
  ].filter((fact): fact is { value: string; label: string } => fact !== null);

  return (
    <section id="top" aria-labelledby="hero-heading" className="relative overflow-hidden">
      <Container className="pb-16 pt-10 sm:pt-16 md:pb-24 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            {profile.availability.available ? (
              <motion.p
                {...rise(0)}
                className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/60 py-1.5 pl-3 pr-4 text-xs text-muted md:hidden"
              >
                <StatusDot />
                {profile.availability.label}
              </motion.p>
            ) : null}

            <motion.ul
              {...rise(0.05)}
              className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted md:mt-0"
            >
              {profile.roles.map((role, i) => (
                <li key={role} className="flex items-center gap-3">
                  {i > 0 ? <span aria-hidden className="h-3 w-px bg-line-strong" /> : null}
                  {role}
                </li>
              ))}
              <li className="flex items-center gap-1.5 max-sm:basis-full sm:before:mr-1.5 sm:before:h-3 sm:before:w-px sm:before:bg-line-strong sm:before:content-['']">
                <MapPin className="size-3.5 text-faint" aria-hidden />
                {profile.location}
              </li>
            </motion.ul>

            <motion.h1
              id="hero-heading"
              {...rise(0.12)}
              className="mt-6 max-w-[13ch] text-balance font-display text-[2.75rem] font-medium leading-[1.02] tracking-[-0.035em] text-fg sm:text-6xl lg:text-[4.6rem]"
            >
              Building mobile experiences{" "}
              <span className="text-muted">&amp; scalable digital products.</span>
            </motion.h1>

            <motion.p
              {...rise(0.2)}
              className="mt-7 max-w-136 text-pretty text-[1.0625rem] leading-relaxed text-muted sm:text-lg"
            >
              {profile.hero.description}
            </motion.p>

            <motion.div {...rise(0.28)} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/#work">
                Explore my work
                <ArrowDownRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden
                />
              </ButtonLink>
              <ButtonLink href="/#contact" variant="secondary">
                Let&apos;s work together
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </ButtonLink>
            </motion.div>

            {resumeUrl ? (
              <motion.p {...rise(0.34)} className="mt-6">
                <a
                  href={resumeUrl}
                  download="Museb_Akbani_Resume.pdf"
                  className="group inline-flex items-center gap-2 text-sm text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-fg hover:decoration-muted"
                >
                  <Download className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
                  Download résumé (PDF)
                </a>
              </motion.p>
            ) : null}
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <HeroVisual />
          </div>
        </div>

        <motion.dl
          {...rise(0.4)}
          className="mt-16 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3 lg:mt-12"
        >
          {facts.map((fact) => (
            <div key={fact.value} className="bg-bg px-5 py-5 sm:py-6">
              <dt className="font-display text-xl font-medium tracking-[-0.02em] text-fg sm:text-2xl">{fact.value}</dt>
              <dd className="mt-1.5 text-sm leading-snug text-muted">{fact.label}</dd>
            </div>
          ))}
        </motion.dl>
      </Container>
    </section>
  );
}
