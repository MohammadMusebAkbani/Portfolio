"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { navItems, profile } from "@/data/profile";
import { Container } from "@/components/ui/Container";
import { StatusDot } from "@/components/ui/Badge";
import { cn, mailtoHref } from "@/lib/utils";

/** `resumeUrl` is only passed when the PDF exists in /public (checked on the server). */
export function Navbar({ resumeUrl }: { resumeUrl?: string | null }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("top");

  // Compact, solid bar once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view (home page only).
  useEffect(() => {
    if (!isHome) return;
    const sections = navItems
      .map((item) => document.getElementById(item.section))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  // Mobile menu: lock scroll and close on Escape.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || open
          ? "border-line bg-bg/85 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <Container>
        <nav aria-label="Primary" className={cn("flex items-center justify-between gap-6 transition-[height] duration-300", scrolled ? "h-14" : "h-16 md:h-18")}>
          <Link
            href="/#top"
            onClick={close}
            className="whitespace-nowrap font-display text-[0.95rem] font-medium tracking-[-0.01em] text-fg transition-colors hover:text-white"
          >
            {profile.name}
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = isHome && active === item.section;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "rounded-full px-3 py-1.5 text-sm transition-colors duration-200",
                        isActive ? "text-fg" : "text-muted hover:text-fg",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            {profile.availability.available ? (
              <p className="hidden items-center gap-2 border-l border-line pl-6 text-xs text-muted lg:flex">
                <StatusDot />
                {profile.availability.label}
              </p>
            ) : null}
            {resumeUrl ? (
              <a
                href={resumeUrl}
                download="Museb_Akbani_Resume.pdf"
                className="hidden h-9 items-center gap-1.5 rounded-full border border-line-strong px-3.5 text-sm text-fg transition-colors hover:border-muted hover:bg-surface lg:inline-flex"
              >
                <Download className="size-3.5" aria-hidden />
                Résumé
              </a>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="-mr-2 inline-flex size-10 items-center justify-center rounded-full text-fg transition-colors hover:bg-surface md:hidden"
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </nav>
      </Container>
    </header>

      {/* Rendered outside <header>: its backdrop-filter would otherwise become the containing block for this fixed panel. */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-40 overflow-y-auto border-t border-line bg-bg md:hidden"
            style={{ top: scrolled ? "calc(3.5rem + 1px)" : "calc(4rem + 1px)" }}
          >
            <Container className="flex min-h-full flex-col pb-10 pt-6">
              <ul className="flex flex-col">
                {navItems.map((item, i) => (
                  <li key={item.href} className="border-b border-line">
                    <Link
                      href={item.href}
                      onClick={close}
                      className="flex items-baseline justify-between py-4 font-display text-2xl font-medium tracking-[-0.02em] text-fg"
                    >
                      {item.label}
                      <span className="text-xs tabular-nums text-faint">0{i + 1}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-auto space-y-5 pt-10">
                {profile.availability.available ? (
                  <p className="flex items-center gap-2 text-sm text-muted">
                    <StatusDot />
                    {profile.availability.label}
                  </p>
                ) : null}
                <a
                  href={mailtoHref(profile.contact.email, "Project enquiry")}
                  className="flex h-12 items-center justify-center gap-2 rounded-full bg-fg text-sm font-medium text-bg"
                >
                  Let&apos;s work together
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
                {resumeUrl ? (
                  <a
                    href={resumeUrl}
                    download="Museb_Akbani_Resume.pdf"
                    onClick={close}
                    className="flex h-12 items-center justify-center gap-2 rounded-full border border-line-strong text-sm font-medium text-fg"
                  >
                    <Download className="size-4" aria-hidden />
                    Download résumé
                  </a>
                ) : null}
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
