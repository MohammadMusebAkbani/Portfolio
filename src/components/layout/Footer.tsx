import Link from "next/link";
import { getSocialLinks, navItems, profile } from "@/data/profile";
import { Container } from "@/components/ui/Container";
import { SocialIcon } from "@/components/ui/BrandIcons";
import { CurrentYear } from "@/components/ui/CurrentYear";

export function Footer() {
  const socials = getSocialLinks();

  return (
    <footer className="border-t border-line">
      <Container className="py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-lg font-medium tracking-[-0.01em] text-fg">{profile.name}</p>
            <p className="mt-1 text-sm text-muted">{profile.title}</p>
            <p className="mt-1 text-sm text-faint">{profile.location}</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-4">
            <p className="label mb-4">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-3 md:grid-cols-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-muted transition-colors hover:text-fg">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {socials.length > 0 ? (
            <div className="md:col-span-3">
              <p className="label mb-4">Elsewhere</p>
              <ul className="space-y-2.5">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 text-sm text-muted transition-colors hover:text-fg"
                    >
                      <SocialIcon label={social.label} className="size-4" />
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {profile.name}. All rights reserved.
          </p>
          <p>Designed and built with Next.js.</p>
        </div>
      </Container>
    </footer>
  );
}
