import { prisma } from "@/lib/db";
import { LOGO_SETTING_KEY } from "@/lib/cms/constants";
import type { Locale, Messages } from "@/lib/i18n";
import { getCloudinaryImageUrl } from "@/lib/cloudinary";

export interface IntercityRoute {
  slug: string;
  title: string;
  body: string | null;
}

export interface FleetPage {
  slug: string;
  name: string;
  body: string | null;
  capacity: string;
  image: string | null;
}

export interface SeoAirportPage {
  slug: string;
  name: string;
  description: string | null;
  code: string;
  city: string;
}


export const DEFAULT_LOGO_URL = "/eurosianviptransferlogo.png";

/**
 * Reads the site logo from the SiteSetting table (managed in /admin/settings).
 * Falls back to the default static logo file if no CMS value has been set,
 * or if the CMS/database is unreachable (never breaks the public site).
 */
export async function getSiteLogoUrl(): Promise<string> {
  try {
    const setting = await prisma.siteSetting.findFirst({ where: { key: LOGO_SETTING_KEY } });
    const url = (setting?.value as { url?: string } | null)?.url;
    return getCloudinaryImageUrl(url, DEFAULT_LOGO_URL);
  } catch (err) {
    console.error("getSiteLogoUrl failed, using default logo:", err);
    return DEFAULT_LOGO_URL;
  }
}

/**
 * Reads a published ContentEntry for a given key + locale (managed in /admin/content).
 * Returns null if nothing is set, unpublished, or on any error — callers should
 * always keep their own hardcoded fallback copy for when this returns null.
 */
export async function getPageContent(key: string, locale: string) {
  try {
    const entry = await prisma.contentEntry.findUnique({ where: { key_locale: { key, locale } } });
    if (!entry || !entry.published) return null;
    return { title: entry.title, body: entry.body };
  } catch (err) {
    console.error(`getPageContent(${key}, ${locale}) failed:`, err);
    return null;
  }
}

/**
 * Reads all global UI strings for a given locale from a single CMS entry.
 * The entry should have a key like `i18n:tr` and its body should be a JSON
 * object matching the structure of the `Messages` type.
 * Returns null if no entry is found, it's unpublished, or on any error.
 */
export async function getLocaleMessages(locale: Locale): Promise<Partial<Messages> | null> {
  try {
    const entry = await prisma.contentEntry.findUnique({
      where: { key_locale: { key: `i18n:${locale}`, locale } },
    });

    if (!entry || !entry.published || typeof entry.body !== "string") return null;

    return JSON.parse(entry.body) as Partial<Messages>;
  } catch (err) {
    console.error(`getLocaleMessages(${locale}) failed:`, err);
    return null;
  }
}

/**
 * Fetches all published intercity routes from the CMS.
 * Assumes entries of type 'INTERCITY_ROUTE' have a valid slug and a 'meta'
 * field with '{ "from": "...", "to": "..." }'.
 */
export async function getIntercityRoutes(locale: string): Promise<IntercityRoute[]> {
  try {
    const entries = await prisma.contentEntry.findMany({
      where: {
        type: "INTERCITY_ROUTE",
        published: true,
        locale,
        slug: { not: null },
      },
      orderBy: { order: "asc" },
      select: {
        slug: true,
        title: true,
        body: true,
      },
    });

    return entries
      .filter((entry): entry is IntercityRoute => !!entry.slug)
      .map((entry) => ({ ...entry, body: entry.body ?? null }));
  } catch (err) {
    console.error(`getIntercityRoutes(${locale}) failed:`, err);
    return [];
  }
}

/**
 * Fetches all published fleet pages from the CMS.
 * Assumes entries of type 'FLEET_PAGE' have a valid slug and a 'meta'
 * field with '{ "capacity": "...", "image": "..." }'.
 */
export async function getFleetPages(locale: string): Promise<FleetPage[]> {
  try {
    const entries = await prisma.contentEntry.findMany({
      where: {
        type: "FLEET_PAGE",
        published: true,
        locale,
        slug: { not: null },
      },
      orderBy: { order: "asc" },
    });

    return entries
      .map((entry) => {
        const meta = entry.meta as { capacity?: string; image?: string };
        if (!entry.slug) return null;
        return { slug: entry.slug, name: entry.title, description: entry.body, capacity: meta?.capacity ?? "N/A", image: meta?.image };
      })
      .filter((page): page is FleetPage => page !== null);
  } catch (err) {
    console.error(`getFleetPages(${locale}) failed:`, err);
    return [];
  }
}

/**
 * Fetches all published SEO airport pages from the CMS.
 * Assumes entries of type 'AIRPORT_PAGE' have a valid slug and a 'meta'
 * field with '{ "code": "...", "city": "..." }'.
 */
export async function getSeoAirports(locale: string): Promise<SeoAirportPage[]> {
  try {
    const entries = await prisma.contentEntry.findMany({
      where: {
        type: "AIRPORT_PAGE",
        published: true,
        locale,
        slug: { not: null },
      },
      orderBy: { order: "asc" },
    });

    return entries
      .map((entry) => {
        const meta = entry.meta as { code?: string; city?: string };
        if (!entry.slug || !meta?.code || !meta?.city) return null;
        return {
          slug: entry.slug, name: entry.title, description: entry.body, code: meta.code, city: meta.city,
        };
      })
      .filter((page): page is SeoAirportPage => page !== null);
  } catch (err) {
    console.error(`getSeoAirports(${locale}) failed:`, err);
    return [];
  }
}

export async function getSeoAirportBySlug(slug: string, locale: string): Promise<SeoAirportPage | null> {
  try {
    const entry = await prisma.contentEntry.findFirst({
      where: { slug, locale, type: "AIRPORT_PAGE", published: true },
    });

    if (!entry) return null;

    const meta = entry.meta as { code?: string; city?: string };
    if (!entry.slug || !meta?.code || !meta?.city) return null;

    return { slug: entry.slug, name: entry.title, description: entry.body, code: meta.code, city: meta.city };
  } catch (err) {
    console.error(`getSeoAirportBySlug(${slug}, ${locale}) failed:`, err);
    return null;
  }
}

export async function getIntercityRouteBySlug(slug: string, locale: string): Promise<IntercityRoute | null> {
  try {
    const entry = await prisma.contentEntry.findFirst({
      where: { slug, locale, type: "INTERCITY_ROUTE", published: true },
      select: {
        slug: true,
        title: true,
        body: true,
      },
    });

    if (!entry || !entry.slug) return null;

    return { ...entry, body: entry.body ?? null };
  } catch (err) {
    console.error(`getIntercityRouteBySlug(${slug}, ${locale}) failed:`, err);
    return null;
  }
}

export async function getFleetPageBySlug(slug: string, locale: string): Promise<FleetPage | null> {
  try {
    const entry = await prisma.contentEntry.findFirst({
      where: { slug, locale, type: "FLEET_PAGE", published: true },
    });

    if (!entry) return null;

    const meta = entry.meta as { capacity?: string; image?: string };
    if (!entry.slug) return null;

    return { slug: entry.slug, name: entry.title, description: entry.body, capacity: meta?.capacity ?? "N/A", image: meta?.image };
  } catch (err) {
    console.error(`getFleetPageBySlug(${slug}, ${locale}) failed:`, err);
    return null;
  }
}
