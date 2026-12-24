import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

const SUPPORT_EMAIL = "timberbook.support@gmail.com";
const LAST_UPDATED = "24 December 2026";

export const metadata: Metadata = {
  title: "TimberBook Privacy Policy",
  description:
    "How the TimberBook Android app handles your data: bills stay on your phone, backups go to your own Google Drive, and crash and usage reports are anonymous.",
  alternates: { canonical: "/timberbook/privacy" },
  robots: { index: true, follow: true },
};

interface PolicySection {
  title: string;
  paragraphs?: string[];
  points?: string[];
}

const sections: PolicySection[] = [
  {
    title: "Who we are",
    paragraphs: [
      "TimberBook is an Android app for timber and wood shops to calculate measurements, make estimates and GST invoices, and track payments. It is developed by Mohammad Museb Akbani in Telangana, India. In this policy, “we” means the developer of TimberBook and “you” means the person using the app.",
    ],
  },
  {
    title: "Your business data stays on your phone",
    paragraphs: [
      "Everything you enter — your business details, bank and UPI details, customers, bills, GST invoices, payments and reminders — is saved only in the app's storage on your phone. TimberBook has no server and no account, and we never receive or see this data.",
    ],
  },
  {
    title: "Google Drive backup (optional)",
    paragraphs: [
      "If you turn on backup, you sign in with your Google account and TimberBook saves backup files in a “TimberBook” folder in your own Google Drive. The app asks only for the Google Drive “drive.file” permission, which lets it see and manage only the files it created itself — never your other Drive files.",
      "The backup files are stored in your Google Drive under Google's terms. We cannot see them. Your Google account email is used only to show which account is connected. You can sign out or stop backups at any time in Settings → Backup & Restore, and delete the backup files from your Google Drive whenever you want.",
      "TimberBook's use of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements. This data is not used for advertising, is not sold, and is not shared with anyone.",
    ],
  },
  {
    title: "Crash reports and usage statistics",
    paragraphs: [
      "To find and fix problems, TimberBook uses two Google Firebase services:",
    ],
    points: [
      "Firebase Crashlytics collects crash reports: the error, the app version, the phone model and Android version.",
      "Firebase Analytics collects usage statistics: which screens are opened and actions such as “bill saved” or “payment added”, with the bill's category only.",
      "These reports never include your customers' names, phone numbers, amounts, bill contents, GSTIN, or bank and UPI details.",
      "Firebase may use an app instance ID and approximate information such as country. TimberBook does not use the Android advertising ID.",
    ],
  },
  {
    title: "Phone permissions",
    points: [
      "Internet — for Google Drive backup, crash reports and app updates.",
      "Notifications — for payment reminders you set yourself.",
      "Storage (older Android versions only) — to save PDF bills and backup files to your Downloads folder.",
      "TimberBook does not access your contacts, location, camera, microphone or SMS.",
    ],
  },
  {
    title: "Sharing",
    paragraphs: [
      "We do not sell, rent or share your data. When you share a PDF bill, statement or backup file — for example on WhatsApp — it goes only to the person or app you choose, through Android's share screen. TimberBook shows no ads.",
    ],
  },
  {
    title: "Keeping and deleting your data",
    points: [
      "Delete any bill or customer inside the app.",
      "Uninstalling TimberBook, or clearing its storage in Android settings, deletes all data on the phone.",
      "Delete the “TimberBook” folder in your Google Drive to remove your backups.",
      "If Android’s own “Backup by Google One” is on for your phone, Android may also back up the app’s data to your Google account. You control this in your phone’s Settings → Google → Backup.",
      "Crash and usage reports are kept by Firebase for a limited time and are not linked to your name. To ask us to delete them, email us from the address below.",
    ],
  },
  {
    title: "Security",
    paragraphs: [
      "Your data is protected by your phone's own security and by your Google account for backups. Data sent to Google Drive and Firebase is encrypted in transit. No method of storage is completely secure, so keep your phone locked and your Google account safe.",
    ],
  },
  {
    title: "Children",
    paragraphs: [
      "TimberBook is a business app for shop owners and is not meant for children under 13. We do not knowingly collect data from children.",
    ],
  },
  {
    title: "Changes to this policy",
    paragraphs: [
      "If this policy changes, we will update this page and the “Last updated” date. Important changes will also be shown in the app.",
    ],
  },
];

export default function TimberBookPrivacyPage() {
  return (
    <Container className="py-24 sm:py-32">
      <article className="max-w-3xl">
        <p className="label">TimberBook</p>
        <h1 className="mt-4 font-display text-4xl font-medium tracking-[-0.03em] text-fg sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-faint">Last updated: {LAST_UPDATED}</p>
        <p className="mt-8 text-lg leading-relaxed text-muted">
          In short: your bills and customers stay on your phone. Backups go only to your own Google
          Drive. Crash and usage reports never contain your business data.
        </p>

        <div className="mt-12 space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-xl font-medium tracking-[-0.02em] text-fg">
                {section.title}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-3 leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
              {section.points ? (
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-faint">
                  {section.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          <section>
            <h2 className="font-display text-xl font-medium tracking-[-0.02em] text-fg">Contact</h2>
            <p className="mt-3 leading-relaxed text-muted">
              Questions about privacy, or a request to delete data? Email{" "}
              <a
                href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("TimberBook privacy")}`}
                className="text-accent underline underline-offset-4 hover:text-fg"
              >
                {SUPPORT_EMAIL}
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </Container>
  );
}
