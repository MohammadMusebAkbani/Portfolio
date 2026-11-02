import type { SkillCategory } from "@/types";

/** Technologies used in professional work. No proficiency percentages by design. */
export const skillCategories: SkillCategory[] = [
  {
    title: "Mobile Development",
    items: ["React Native", "Expo", "React Native CLI", "Flutter", "TypeScript", "iOS & Android"],
  },
  {
    title: "Frontend",
    items: ["React.js", "Next.js", "JavaScript", "Tailwind CSS", "NativeWind", "HTML & CSS"],
  },
  {
    title: "State Management",
    items: ["Zustand", "Redux"],
  },
  {
    title: "Backend & Database",
    items: ["Node.js", "NestJS", "PostgreSQL", "Prisma", "Firebase", "Supabase"],
  },
  {
    title: "API & Integration",
    items: [
      "REST APIs",
      "Authentication & RBAC",
      "Stripe & Razorpay",
      "File uploads",
      "Push notifications (FCM)",
      "Google Maps & Geofencing",
    ],
  },
  {
    title: "Tools & Testing",
    items: [
      "Git & GitHub",
      "Android Studio",
      "VS Code",
      "Expo CLI",
      "Jest",
      "React Native Testing Library",
      "GitHub Actions",
    ],
  },
];

/** Shown separately so they are never confused with professional experience. */
export const currentlyLearning: string[] = ["GraphQL", "Apollo Client"];
