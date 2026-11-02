import type { ExperienceEntry } from "@/types";

/**
 * Employment history — sourced from the developer's résumé.
 * Set `published: false` to hide an entry.
 */
export const experience: ExperienceEntry[] = [
  {
    company: "Triva Consultancy Pvt. Ltd.",
    title: "React Native Developer",
    period: "Jun 2026 – Present",
    mode: "On-site · Hyderabad",
    responsibilities: [
      "Built the frontend and backend of MHostel, a hostel management application with separate Student and Warden modules, now used by 5K+ students.",
      "Student module: login, profile, room details, attendance, leave requests, complaints, fee status, notifications and announcements.",
      "Warden module: student management, room allocation, attendance, leave approvals, complaint resolution, broadcasts and reports.",
      "Implemented secure authentication, role-based access control, push notifications and REST API integration.",
    ],
    stack: ["React Native CLI", "TypeScript", "REST APIs", "Push notifications"],
    published: true,
  },
  {
    company: "Cresol Infoserv Pvt. Ltd.",
    title: "React Native Developer",
    period: "Sep 2025 – Feb 2026",
    mode: "On-site · Hyderabad",
    responsibilities: [
      "Developed telemedicine, OTT and HRMS mobile applications for iOS and Android.",
      "Implemented appointment booking, consultation pipelines, subscription models and employee management features.",
      "Integrated REST APIs, secure authentication flows and the Razorpay payment gateway, building reusable UI components.",
      "Worked with designers, backend developers and product managers; supported testing, debugging and production releases.",
    ],
    stack: ["React Native", "REST APIs", "Razorpay"],
    published: true,
  },
  {
    company: "Blackcoffer Pvt. Ltd.",
    title: "Software Engineer",
    period: "Jul 2025 – Aug 2025",
    mode: "Remote",
    responsibilities: [
      "Maintained and optimised a production telemedicine app for iOS and Android.",
      "Resolved timezone-related scheduling conflicts for accurate appointment booking across international regions.",
      "Fixed media library integration and native library compatibility issues, improving stability on both platforms.",
      "Enhanced the in-app chat module for real-time doctor–patient communication.",
    ],
    stack: ["React Native", "Native modules", "Timezone handling"],
    published: true,
  },
  {
    company: "Triboclad Tech Pvt. Ltd.",
    title: "Software Engineer",
    period: "May 2023 – Jul 2025",
    mode: "Remote",
    responsibilities: [
      "Built features for a cross-platform e-commerce app with React Native and Firebase, including secure checkout and real-time updates.",
      "Built an offline-first machinery tracking app for field agents, with QR scanning, GPS tracking and background sync to Firestore.",
      "Optimised performance for low-end Android devices and revamped UI/UX across iOS and Android, contributing to a 25% increase in user engagement.",
      "Implemented Zustand and Redux for scalable state management in Agile sprints.",
    ],
    stack: ["React Native", "ReactJS", "Firebase", "Firestore", "Zustand", "Redux"],
    published: true,
  },
  {
    company: "Self-Employed",
    title: "Business Owner",
    period: "Jun 2018 – Apr 2023",
    mode: "India",
    responsibilities: [
      "Ran an independent business, building client management, operations and problem-solving skills.",
      "Pursued self-directed software development learning ahead of moving into full-time mobile development.",
    ],
    published: true,
  },
];

export function getPublishedExperience(): ExperienceEntry[] {
  return experience.filter(
    (entry) =>
      entry.published &&
      entry.company.trim() !== "" &&
      entry.title.trim() !== "" &&
      entry.period.trim() !== "",
  );
}
