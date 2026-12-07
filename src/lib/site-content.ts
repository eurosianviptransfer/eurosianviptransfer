import { airports as operationalAirports } from "@/lib/airports";

export const seoLocales = ["tr", "en", "de", "ru"] as const;
export type SeoLocale = (typeof seoLocales)[number];

export const seoLocaleNames: Record<SeoLocale, string> = { tr: "Türkçe", en: "English", de: "Deutsch", ru: "Русский" };

export type SeoAirport = { code: string; city: string; name: string; slug: string; description: string };

export function localizedPath(locale: SeoLocale, path = "") { return `/${locale}${path ? `/${path.replace(/^\//, "")}` : ""}`; }

