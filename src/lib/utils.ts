import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

/** True when a string or array actually has content worth showing. */
export function hasContent(value: string | readonly unknown[] | undefined | null): boolean {
  if (value == null) return false;
  if (typeof value === "string") return value.trim().length > 0;
  return value.length > 0;
}

/**
 * Base URL for canonical links, sitemap and Open Graph.
 * 1. NEXT_PUBLIC_SITE_URL (set when a custom domain is connected)
 * 2. Vercel's production URL (provided automatically on Vercel)
 * 3. localhost for development
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProduction) return `https://${vercelProduction}`;

  const vercelPreview = process.env.VERCEL_URL?.trim();
  if (vercelPreview) return `https://${vercelPreview}`;

  return "http://localhost:3000";
}

export function mailtoHref(email: string, subject?: string): string {
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : "";
  return `mailto:${email}${query}`;
}

/**
 * Opens a Gmail compose window in the browser. A fallback for desktop visitors
 * whose computer has no default mail app (where mailto: links do nothing).
 */
export function gmailComposeHref(email: string, subject?: string): string {
  const params = new URLSearchParams({ view: "cm", fs: "1", to: email });
  if (subject) params.set("su", subject);
  // Use %20 rather than "+" for spaces so the subject reads correctly in Gmail.
  return `https://mail.google.com/mail/?${params.toString().replace(/\+/g, "%20")}`;
}
