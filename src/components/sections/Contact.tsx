import { ArrowUpRight, Download, FileText, Mail, MapPin, Phone } from "lucide-react";
import { getSocialLinks, profile } from "@/data/profile";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SocialIcon } from "@/components/ui/BrandIcons";
import { StatusDot } from "@/components/ui/Badge";
import { gmailComposeHref, mailtoHref } from "@/lib/utils";
import { getResumeUrl } from "@/lib/resume";

interface ContactRow {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  download?: boolean;
  icon: React.ReactNode;
}

export function Contact() {
  const { email, phone, phoneDisplay } = profile.contact;
  const resumeUrl = getResumeUrl();

  const rows: ContactRow[] = [
    { label: "Email", value: email, href: mailtoHref(email, "Project enquiry"), icon: <Mail className="size-4" aria-hidden /> },
    ...(phone ? [{ label: "Phone", value: phoneDisplay || phone, href: `tel:${phone}`, icon: <Phone className="size-4" aria-hidden /> }] : []),
    ...getSocialLinks().map((social) => ({
      label: social.label,
      value: "View profile",
      href: social.href,
      external: true,
      icon: <SocialIcon label={social.label} className="size-4" />,
    })),
    ...(resumeUrl ? [{ label: "Résumé", value: "Download PDF", href: resumeUrl, download: true, icon: <FileText className="size-4" aria-hidden /> }] : []),
    { label: "Location", value: profile.location, icon: <MapPin className="size-4" aria-hidden /> },
  ];

  return (
    <section id="contact" aria-labelledby="contact-heading" className="border-t border-line py-20 md:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <p className="label flex items-center gap-3">
              <span className="tabular-nums text-accent">06</span>
              <span aria-hidden className="h-px w-6 bg-line-strong" />
              <span>Contact</span>
            </p>
            <h2
              id="contact-heading"
              className="mt-6 max-w-[14ch] text-balance font-display text-[2.4rem] font-medium leading-[1.04] tracking-[-0.03em] text-fg sm:text-6xl"
            >
              Have a project in mind? <span className="text-muted">Let&apos;s build something useful.</span>
            </h2>
            <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted">{profile.contact.description}</p>

            {profile.availability.available ? (
              <p className="mt-6 flex items-center gap-2.5 text-sm text-muted">
                <StatusDot />
                {profile.availability.label}
              </p>
            ) : null}

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <ButtonLink href={mailtoHref(email, "Project enquiry")}>
                Email me
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </ButtonLink>
              <a
                href={gmailComposeHref(email, "Project enquiry")}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium text-fg transition-colors duration-300 hover:border-muted hover:bg-surface"
              >
                <Mail className="size-4" aria-hidden />
                Open in Gmail
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              {resumeUrl ? (
                <a
                  href={resumeUrl}
                  download="Museb_Akbani_Resume.pdf"
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium text-fg transition-colors duration-300 hover:border-muted hover:bg-surface"
                >
                  <Download className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
                  Download résumé
                </a>
              ) : null}
              <CopyButton value={email} label={`Copy email address ${email}`} />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 lg:pt-16">
            <ul className="border-t border-line">
              {rows.map((row) => {
                const content = (
                  <>
                    <span className="flex shrink-0 items-center gap-3 text-faint">
                      {row.icon}
                      <span className="label">{row.label}</span>
                    </span>
                    <span className="flex min-w-0 items-center gap-2 text-[0.9375rem] text-fg">
                      <span className="truncate">{row.value}</span>
                      {row.href ? (
                        <ArrowUpRight className="size-4 shrink-0 text-faint transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden />
                      ) : null}
                    </span>
                  </>
                );
                const rowClass = "group flex items-center justify-between gap-4 border-b border-line py-4";
                return (
                  <li key={row.label}>
                    {row.href ? (
                      <a
                        href={row.href}
                        className={`${rowClass} transition-colors hover:border-line-strong`}
                        {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        {...(row.download ? { download: "Museb_Akbani_Resume.pdf" } : {})}
                      >
                        {content}
                      </a>
                    ) : (
                      <div className={rowClass}>{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
