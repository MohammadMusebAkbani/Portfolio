import fs from "node:fs";
import path from "node:path";
import { profile } from "@/data/profile";

/**
 * Returns the résumé URL only if it is an external link or the file actually exists in /public.
 * Prevents a broken download link if the PDF hasn't been added yet.
 */
export function getResumeUrl(): string | null {
  const url = profile.contact.resumeUrl.trim();
  if (!url) return null;
  if (/^https?:\/\//.test(url)) return url;
  const file = path.join(process.cwd(), "public", url.replace(/^\/+/, ""));
  return fs.existsSync(file) ? url : null;
}
