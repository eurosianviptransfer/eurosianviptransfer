import type { MetadataRoute } from "next";
import { getAppUrl } from "@/lib/app-url";
import { seoLocales } from "@/lib/site-content";
import { prisma } from "@/lib/db";
import type { Locale } from "@/lib/i18n";
import { getIntercityRoutes, getFleetPages, getSeoAirports } from "@/lib/cms/read";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getAppUrl();
  const now = new Date();
  const urls: MetadataRoute.Sitemap = [];
  // Sadece 'PAGE' türünde, 'published' olan ve bir 'slug' içeren içerikleri alıyoruz.
  const dynamicPages = await prisma.contentEntry.findMany({
    where: {
      type: "PAGE",
      published: true,
      slug: { not: null },
      locale: { in: seoLocales as unknown as string[] },
    },
    select: {
      slug: true,
      locale: true,
      updatedAt: true,
    },
  });
  const locales = seoLocales as unknown as Locale[];

  for (const lang of locales) {
    urls.push({ url: `${base}/${lang}`, lastModified: now, changeFrequency: "weekly", priority: 1 });

    // Şehirlerarası rotaları CMS'ten çek
    const intercityRoutes = await getIntercityRoutes(lang);
    for (const route of intercityRoutes) {
      urls.push({ url: `${base}/${lang}/sehirlerarasi-transfer/${route.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.7 });
    }

    const seoAirports = await getSeoAirports(lang);
    for (const airport of seoAirports) {
      urls.push({ url: `${base}/${lang}/havalimani-transferi/${airport.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.7 });
    }

    const fleetPages = await getFleetPages(lang);
    for (const vehicle of fleetPages) urls.push({ url: `${base}/${lang}/filomuz/${vehicle.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.6 });
  }
  for (const page of dynamicPages) {
    if (page.slug) {
      urls.push({
        url: `${base}/${page.locale}/${page.slug}`,
        lastModified: page.updatedAt,
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }
  }

  return [{ url: base, lastModified: now, changeFrequency: "daily", priority: 1 }, ...urls];
}
