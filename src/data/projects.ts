import type { Project } from "@/types";

/**
 * PROJECT RECORDS
 *
 * Authenticity rules:
 *  - `role` and `contributions` must only contain work the developer has confirmed.
 *  - `productFeatures` describe the product (e.g. from the public store listing) and are
 *    shown under a separate "Product capabilities" heading — never as personal work.
 *  - `stats` must be developer-supplied figures.
 *  - `screenshots`: add approved images to /public/images/projects/<slug>/ and list them here.
 *  - Leave a field empty/undefined to hide it on the website.
 */
export const projects: Project[] = [
  {
    slug: "timberbook",
    name: "TimberBook – Timber Billing & GST",
    shortName: "TimberBook",
    category: "Business · Billing & GST",
    platforms: ["Android"],
    summary:
      "A billing app for timber and wood shops: CFT, CBM, Sq.ft and RFT calculators, estimates and GST invoices as PDF with UPI QR, payments and daily Google Drive backup.",
    overview:
      "TimberBook turns a timber shop's measurement book into an app. Four calculators — Cut Size, Doors & Plywood, Frames & Pieces and Round Logs — work out CFT, CBM, Sq.ft, RFT and Hoppus CFT as the owner types, and every bill can be saved, shared as a PDF estimate or issued as a GST tax invoice.",
    purpose:
      "Timber shops still measure in notebooks and calculate by hand, which leads to mistakes in quantities, rates and GST. TimberBook keeps the calculations exact, numbers GST invoices in order, tracks what each customer still owes and backs everything up to the owner's own Google Drive — with all data staying on the phone.",
    releaseStatus: "Closed testing on Google Play",
    involvement: "Solo · Design to release",
    role: "Sole developer — designed, built, tested and released the app on my own",
    contributions: [
      "Four measurement calculators (CFT, CBM, Sq.ft, RFT and Hoppus CFT) with exact rounding and live totals.",
      "Offline-first storage in SQLite with versioned schema migrations and database triggers that lock issued GST invoices.",
      "GST tax invoices with consecutive numbering per financial year, CGST/SGST or IGST by place of supply, edit history, and safe deletion of only the latest invoice.",
      "PDF estimates and invoices with a UPI payment QR code, amount in words and business branding, shared from the phone.",
      "Payments, money-to-collect tracking, customer statements and local payment reminder notifications.",
      "Daily automatic backup and restore with the user's own Google Drive, using Google Sign-In and the limited drive.file permission.",
      "Crash and usage monitoring with Firebase Crashlytics and Firebase Analytics, switched off in development builds.",
      "Sales and GST reports, in-app updates, release signing and the Google Play release.",
      "Automated tests with Jest — over 600 tests covering calculations, database rules and screens.",
    ],
    productFeatures: [
      "Cut Size, Doors & Plywood, Frames & Pieces and Round Logs calculators",
      "Total CFT shown in CBM too",
      "Estimates and GST tax invoices as PDF",
      "UPI QR code on bills for direct payment",
      "Share bills on WhatsApp",
      "Payments, part payments and money to collect",
      "Payment reminders",
      "Customers and customer statements",
      "Monthly sales and GST reports",
      "Daily backup to the user's own Google Drive",
      "Works offline — data stays on the phone",
    ],
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "React Navigation",
      "Zustand",
      "TanStack Query",
      "SQLite (expo-sqlite)",
      "NativeWind",
      "Firebase Crashlytics",
      "Firebase Analytics",
      "Google Drive API",
      "Google Sign-In",
      "expo-print (PDF)",
      "expo-notifications",
      "Jest",
    ],
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.timberbook.app",
      },
    ],
    // Captured from the app with test data only (no real customers).
    screenshots: [
      { src: "/images/projects/timberbook/01.jpg", alt: "TimberBook dashboard with the Cut Size, Doors & Plywood, Frames & Pieces and Round Logs calculators", width: 720, height: 1600 },
      { src: "/images/projects/timberbook/02.jpg", alt: "TimberBook Cut Size register with three rows and the total in CFT and CBM", width: 720, height: 1600 },
      { src: "/images/projects/timberbook/03.jpg", alt: "TimberBook Round Logs register working out Hoppus CFT from girth and length", width: 720, height: 1600 },
      { src: "/images/projects/timberbook/04.jpg", alt: "TimberBook PDF estimate preview with a UPI payment QR code", width: 720, height: 1600 },
      { src: "/images/projects/timberbook/05.jpg", alt: "TimberBook dashboard with payments due, sales this month, money to collect and monthly GST", width: 720, height: 1600 },
      { src: "/images/projects/timberbook/06.jpg", alt: "TimberBook saved bills list with payment status and a locked GST invoice", width: 720, height: 1600 },
    ],
    icon: "/images/projects/timberbook/icon.png",
    cover: "academic",
    published: true,
  },
  {
    slug: "mudu",
    name: "MUDU – My University Digital Universe",
    shortName: "MUDU",
    category: "Education · University Management",
    platforms: ["Android", "iOS"],
    summary:
      "An academic management app for colleges with dedicated student, faculty and administrator portals.",
    overview:
      "MUDU brings everyday academic activity into one mobile platform, with separate portals for students, faculty and administrators.",
    purpose:
      "Academic information — attendance, assessments, course content, assignments and timetables — is often spread across disconnected systems. MUDU consolidates it so each role sees what they need in one place.",
    organization: "Mpower AI",
    publisher: "Malla Reddy University",
    releaseStatus: "Live on Google Play",
    involvement: "Team · Frontend",
    role: "Frontend development for Android and iOS, as part of the development team",
    contributions: [],
    productFeatures: [
      "Attendance",
      "Quizzes and assessments",
      "Syllabus and course content",
      "Assignments",
      "Timetables",
      "Announcements",
      "Academic management",
    ],
    stack: [],
    stats: [
      { value: "10K+", label: "Google Play downloads" },
      { value: "8K+", label: "iOS downloads" },
    ],
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.mrvtcapp",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/in/app/mudu/id6764785954",
      },
    ],
    // Source: public Google Play listing (com.mrvtcapp). First image is used as the cover.
    screenshots: [
      { src: "/images/projects/mudu/03.jpg", alt: "MUDU home dashboard with a welcome card, overview tiles and today's classes", width: 720, height: 1600 },
      { src: "/images/projects/mudu/02.jpg", alt: "MUDU ERP login screen with university selection, email and password fields", width: 720, height: 1600 },
      { src: "/images/projects/mudu/04.jpg", alt: "MUDU faculty profile screen showing basic information", width: 720, height: 1600 },
      { src: "/images/projects/mudu/05.png", alt: "MUDU course content screen listing modules and topics", width: 713, height: 1600 },
      { src: "/images/projects/mudu/06.png", alt: "MUDU course content screen with an expanded module and its published materials", width: 713, height: 1600 },
      { src: "/images/projects/mudu/01.png", alt: "MUDU splash screen with the My University Digital Universe logo", width: 720, height: 1600 },
    ],
    icon: "/images/projects/mudu/icon.png",
    cover: "academic",
    published: true,
  },
  {
    slug: "shafi-healthcare",
    name: "Shafi – Digital Healthcare Platform",
    shortName: "Shafi",
    category: "Healthcare · Telemedicine",
    platforms: ["Android", "iOS"],
    summary:
      "A telemedicine app connecting patients with US-accredited, Arabic-speaking doctors for secure online consultations and personalised advice based on their health records.",
    overview:
      "Shafi connects patients and families across the Middle East with verified US specialists for trusted, bilingual online consultations. It is built around two components — Patient and Physician — so physicians can give personalised advice based on each patient's health data.",
    purpose:
      "Patients upload lab results, body images and medical notes as PDF, Excel or Doc files from their phone, and physicians review them to provide personalised guidance — with patient privacy and consent built in.",
    publisher: "Chahin Technology Solutions LLC",
    releaseStatus: "Live on Google Play",
    involvement: "Team · Payments, chat & uploads",
    role: "React Native developer — payments, chat and file upload integration",
    contributions: [
      "Integrated the Stripe Payment Intent API for in-app payments.",
      "Implemented the payment confirmation flow.",
      "Integrated the payment confirmation email API.",
      "Integrated the chat API for patient–physician communication.",
      "Built file upload functionality for medical documents and reports.",
    ],
    productFeatures: [
      "Secure video consultations with US-accredited specialists (50+ doctors across 30+ medical fields)",
      "Bilingual English and Arabic care",
      "Separate patient and physician experiences",
      "Upload of lab results, body images and medical notes (PDF, Excel, Doc)",
      "Personalised advice from physicians",
      "Physician availability scheduling",
      "Consultation booking",
      "AI health assistant (Mona)",
      "Medcard",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Stripe"],
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.shafi.health",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/in/app/shafi-%D8%B4%D8%A7%D9%81%D9%8A/id6447759146",
      },
    ],
    // Source: public Google Play listing (com.shafi.health).
    screenshots: [
      { src: "/images/projects/shafi-healthcare/01.png", alt: "Shafi welcome screen with the logo, Sign in and Registration buttons", width: 707, height: 1600 },
      { src: "/images/projects/shafi-healthcare/03.png", alt: "Shafi consultation tab with a New consultation card and Home, Medcard, Consult and AI Bot navigation", width: 786, height: 1600 },
      { src: "/images/projects/shafi-healthcare/02.png", alt: "Shafi physician availability screen with a weekly date picker and time slots", width: 707, height: 1600 },
    ],
    icon: "/images/projects/shafi-healthcare/icon.png",
    cover: "health",
    published: true,
  },
  {
    slug: "hrms",
    name: "HRMS – Employee Management System",
    shortName: "HRMS",
    category: "Enterprise · Workforce Management",
    platforms: ["Android", "iOS"],
    summary:
      "A workforce app with geofenced clock-in, live location tracking, role-based access, tasks, leave and payroll workflows.",
    overview:
      "A real-time employee management and tracking application for organisations that need verified attendance and day-to-day workforce workflows on mobile.",
    purpose:
      "Attendance must be trustworthy: employees can only clock in and out within the company radius, while managers handle tasks, leave and payroll from the same app.",
    involvement: "Solo · Frontend & backend",
    role: "Sole developer — designed and built the frontend and backend from scratch",
    contributions: [
      "Role-based authentication and logins.",
      "Radius-restricted (geofenced) clock-in and clock-out with Google Maps.",
      "Live location tracking.",
      "Push notifications with Firebase Cloud Messaging.",
      "Task assignment, leave applications and payroll tracking.",
      "Device-integrity checks that block attendance from emulators, jailbroken or rooted devices and devices with developer mode enabled.",
    ],
    productFeatures: [],
    stack: [
      "React Native CLI",
      "TypeScript",
      "Zustand",
      "Firebase Cloud Messaging",
      "Google Maps API",
      "Geofencing",
      "NativeWind",
    ],
    stats: [{ value: "50–200", label: "employees served" }],
    links: [], // No public store link confirmed.
    screenshots: [],
    cover: "map",
    published: true,
  },
  {
    slug: "mhostel",
    name: "MHostel – Hostel Management",
    shortName: "MHostel",
    category: "Management · Student Operations",
    platforms: ["Android", "iOS"],
    summary:
      "A hostel management app that connects students and wardens, covering gate passes, complaints, announcements and attendance in one place.",
    overview:
      "MHostel is a hostel management application that simplifies communication and daily hostel operations for students and wardens.",
    purpose:
      "It gives hostels a secure, paperless platform for managing student requests, communication and daily activities — replacing paper registers and scattered messages.",
    releaseStatus: "Live on Google Play",
    organization: "Mpower AI",
    publisher: "Malla Reddy University",
    involvement: "Frontend & backend",
    role: "Frontend and backend development",
    contributions: [
      "Student module: login, profile, room details, attendance, leave requests, complaints, fee status and announcements.",
      "Warden module: student management, room allocation, attendance, leave approval, complaint resolution, broadcasts and reports.",
      "Secure authentication, role-based access control, push notifications and REST API integration.",
    ],
    productFeatures: [
      "Student management",
      "Bed allocation with room layout",
      "Block, floor and room-wise attendance",
      "SmartFace face-scan attendance logs",
      "Gate pass requests with warden approval",
      "Complaints with warden resolution workflow",
      "Hostel notices and announcements",
      "Digital leave requests",
      "Separate warden and student access",
    ],
    stack: ["React Native CLI", "TypeScript", "REST APIs", "Role-based access control", "Push notifications"],
    stats: [
      { value: "1K+", label: "Google Play downloads" },
      { value: "500+", label: "iOS downloads" },
    ],
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.mhostel",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/in/app/mhostel/id6796576473",
      },
    ],
    // Source: public Google Play listing (com.mhostel). Screens showing student personal details are deliberately excluded.
    screenshots: [
      { src: "/images/projects/mhostel/01.jpg", alt: "MHostel warden dashboard with assigned hostel blocks, overview statistics and quick actions", width: 720, height: 1600 },
      { src: "/images/projects/mhostel/02.jpg", alt: "MHostel attendance screen listing hostel blocks with floor and student counts", width: 720, height: 1600 },
      { src: "/images/projects/mhostel/03.jpg", alt: "MHostel SmartFace logs screen for face-scan camera attendance with export", width: 720, height: 1600 },
      { src: "/images/projects/mhostel/05.jpg", alt: "MHostel sign-in screen for students and staff", width: 720, height: 1600 },
    ],
    icon: "/images/projects/mhostel/icon.png",
    cover: "rooms",
    published: true,
  },
  {
    slug: "mentors",
    name: "Mentors – Current Affairs & GK",
    shortName: "Mentors",
    category: "Education · E-Learning",
    platforms: ["Android"],
    summary:
      "A learning app for current affairs and general knowledge, with free daily updates, interactive quizzes and premium GK content through subscription plans.",
    overview:
      "Mentors is an interactive learning platform focused on current affairs, general knowledge and knowledge development.",
    purpose:
      "Learners stay updated with free current affairs, challenge themselves with interactive quizzes and unlock premium GK content through flexible subscription plans.",
    organization: "Cresol Infoserv Pvt. Ltd.",
    releaseStatus: "Live on Google Play",
    involvement: "Solo · Frontend & backend",
    role: "Sole developer — built the frontend and backend",
    contributions: [],
    productFeatures: [
      "Free current affairs articles",
      "GK content",
      "Daily quizzes with unlimited retakes",
      "Leaderboards",
      "Premium content via subscription plans",
    ],
    stack: [],
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.cresolinfoservpvtltd.Mentors",
      },
    ],
    // Source: public Google Play listing (com.cresolinfoservpvtltd.Mentors).
    screenshots: [
      { src: "/images/projects/mentors/05.jpg", alt: "Mentors home screen with today's GK quiz, categories and subscription card", width: 800, height: 1600 },
      { src: "/images/projects/mentors/01.jpg", alt: "Mentors quiz leaderboard showing top-ranked learners", width: 800, height: 1600 },
      { src: "/images/projects/mentors/02.jpg", alt: "Mentors timed GK quiz question with multiple-choice answers", width: 800, height: 1600 },
      { src: "/images/projects/mentors/03.jpg", alt: "Mentors current affairs article view", width: 800, height: 1600 },
      { src: "/images/projects/mentors/04.jpg", alt: "Mentors quiz result screen with review answers and retake options", width: 800, height: 1600 },
    ],
    icon: "/images/projects/mentors/icon.png",
    cover: "quiz",
    published: true,
  },
  {
    slug: "gor-talkies",
    name: "Gor Talkies – Streaming Platform",
    shortName: "Gor Talkies",
    category: "Entertainment · Video Streaming",
    platforms: ["Android"],
    summary:
      "A streaming platform made exclusively for Banjara cinema, video songs, audio songs and tribal storytelling.",
    overview:
      "Gor Talkies is a digital entertainment platform created exclusively to showcase films, stories and creative content from the Banjara tribal community.",
    purpose:
      "It preserves cultural heritage while giving audiences modern digital access to meaningful entertainment — movies, video songs and audio songs.",
    organization: "Cresol Infoserv Pvt. Ltd.",
    releaseStatus: "Live on Google Play",
    involvement: "Solo · Frontend & backend",
    role: "Sole developer — built the frontend and backend",
    contributions: [],
    productFeatures: [
      "Banjara films and stories",
      "Video songs and audio songs",
      "OTP sign-in",
      "Five app languages: Telugu, Hindi, English, Marathi and Kannada",
      "Continue watching",
    ],
    stack: [],
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.user.gortalkies",
      },
    ],
    // Source: public Google Play listing (com.user.gortalkies).
    screenshots: [
      { src: "/images/projects/gor-talkies/03.png", alt: "Gor Talkies home screen with a featured banner, continue watching, movies and songs rows", width: 900, height: 1600 },
      { src: "/images/projects/gor-talkies/02.png", alt: "Gor Talkies language selection screen offering English, Telugu, Hindi, Marathi and Kannada", width: 900, height: 1600 },
      { src: "/images/projects/gor-talkies/01.png", alt: "Gor Talkies phone-number sign-in and OTP verification screens", width: 900, height: 1600 },
    ],
    icon: "/images/projects/gor-talkies/icon.png",
    cover: "media",
    published: true,
  },
  {
    slug: "mrgi-admissions",
    name: "MRGI Admissions",
    shortName: "Admissions",
    category: "Education · Admissions CRM",
    platforms: ["Android"],
    summary:
      "An admissions CRM that helps university admissions teams manage leads, follow-ups, applications and conversions from mobile.",
    overview:
      "MRGI Admissions is a mobile admissions CRM for the admissions staff of Malla Reddy Group of Universities.",
    purpose:
      "Admissions teams track assigned leads, pending follow-ups, application payments and conversions in one place, helping them manage campus outreach and student relationships.",
    organization: "Mpower AI",
    publisher: "Malla Reddy University",
    releaseStatus: "Closed testing · in development",
    involvement: "Team · Frontend & backend",
    role: "Frontend and backend development as part of the team — in active development",
    contributions: [],
    productFeatures: [
      "Lead assignment and management",
      "Follow-up tracking",
      "Applications and payment status overview",
      "Conversion tracking",
      "Secure staff sign-in",
    ],
    stack: [],
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.mrgiadmissions",
      },
    ],
    // Source: Google Play listing (com.mrgiadmissions, closed testing).
    screenshots: [
      { src: "/images/projects/mrgi-admissions/05.jpg", alt: "MRGI Admissions onboarding screen: manage admissions and build stronger student relationships", width: 720, height: 1600 },
      { src: "/images/projects/mrgi-admissions/03.jpg", alt: "MRGI Admissions leads dashboard with lead totals, application payment status and follow-ups", width: 720, height: 1600 },
      { src: "/images/projects/mrgi-admissions/01.jpg", alt: "MRGI Admissions home screen with assigned leads, pending follow-ups and weekly productivity", width: 720, height: 1600 },
      { src: "/images/projects/mrgi-admissions/04.jpg", alt: "MRGI Admissions My Leads screen with items needing attention and lead counts", width: 720, height: 1600 },
      { src: "/images/projects/mrgi-admissions/02.jpg", alt: "MRGI Admissions CRM login screen", width: 720, height: 1600 },
    ],
    icon: "/images/projects/mrgi-admissions/icon.png",
    cover: "academic",
    published: true,
  },
];

export function getPublishedProjects(): Project[] {
  return projects.filter((project) => project.published);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getPublishedProjects().find((project) => project.slug === slug);
}
