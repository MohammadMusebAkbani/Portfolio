import { getSocialLinks, profile } from "@/data/profile";
import { getSiteUrl } from "@/lib/utils";

/** Structured Person data built only from verified profile information. */
export function PersonJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    url: getSiteUrl(),
    email: `mailto:${profile.contact.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      addressCountry: "IN",
    },
    knowsAbout: ["React Native", "Expo", "TypeScript", "React.js", "Next.js", "Mobile app development"],
    sameAs: getSocialLinks().map((link) => link.href),
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here; "<" is escaped to avoid closing the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
