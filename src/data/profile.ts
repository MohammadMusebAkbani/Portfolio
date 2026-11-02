import type { NavItem, Profile } from "@/types";

/**
 * CENTRAL CONFIGURATION
 * Edit personal details, contact links and copy here.
 * Empty strings are hidden on the website (e.g. add a GitHub or Upwork URL to show it).
 */
export const profile: Profile = {
  name: "Mohammad Museb Akbani",
  shortName: "Museb Akbani",
  title: "React Native & Full-Stack Developer",
  roles: ["React Native Developer", "Full-Stack Developer"],
  location: "Hyderabad, India",
  yearsOfExperience: "3+",
  availability: {
    available: true,
    label: "Available for freelance projects",
  },
  hero: {
    heading: "Building mobile experiences & scalable digital products.",
    description:
      "I'm a React Native and Full-Stack Developer focused on building reliable mobile applications, responsive interfaces and API-driven solutions.",
  },
  about: {
    paragraphs: [
      "I'm a software developer focused on building practical digital products and reliable mobile experiences.",
      "My work spans React Native mobile development, frontend engineering, backend integration and production application maintenance — across education, healthcare, entertainment and enterprise products.",
      "I enjoy solving real engineering problems, integrating complex APIs and creating maintainable software that works reliably across devices.",
    ],
    languages: ["English", "Hindi", "Gujarati", "Marathi (intermediate)"],
    education: [
      "B.E. Computer Science — Nagpur University (2015–2018)",
      "Diploma in Computer Science — Polytechnic (2012–2015)",
    ],
    certifications: [
      "Responsive Web Design — freeCodeCamp (2024)",
      "JavaScript Algorithms and Data Structures — freeCodeCamp (2024)",
      "Front End Development Libraries — freeCodeCamp (2024)",
    ],
  },
  contact: {
    heading: "Have a project in mind? Let's build something useful.",
    description:
      "I'm open to freelance development projects, collaboration and professional opportunities.",
    email: "akbanimuseb0009@gmail.com",
    phone: "+917020645347",
    phoneDisplay: "+91 70206 45347",
    linkedin: "https://www.linkedin.com/in/mohammad-museb-akbani-714bb1b6/",
    github: "", // TODO: add public GitHub profile URL
    upwork: "", // TODO: add Upwork profile URL
    // Shown only when the file exists in /public (checked at build time).
    resumeUrl: "/Museb_Akbani_Resume.pdf",
  },
  seo: {
    title: "Mohammad Museb Akbani — React Native & Full-Stack Developer",
    description:
      "React Native and Full-Stack Developer in Hyderabad, India, building and maintaining production iOS and Android apps, responsive web interfaces and API-driven products. Available for freelance projects.",
    keywords: [
      "React Native developer",
      "Full-Stack developer",
      "Freelance mobile app developer",
      "Hyderabad",
      "TypeScript",
      "Expo",
      "React.js",
      "iOS and Android apps",
    ],
  },
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/#top", section: "top" },
  { label: "Work", href: "/#work", section: "work" },
  { label: "About", href: "/#about", section: "about" },
  { label: "Expertise", href: "/#expertise", section: "expertise" },
  { label: "Contact", href: "/#contact", section: "contact" },
];

export function getSocialLinks() {
  const { linkedin, github, upwork } = profile.contact;
  return [
    { label: "LinkedIn", href: linkedin },
    { label: "GitHub", href: github },
    { label: "Upwork", href: upwork },
  ].filter((link) => link.href.trim().length > 0);
}
