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
