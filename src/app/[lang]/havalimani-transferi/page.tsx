import type { Metadata } from "next";
import { SeoCollection, SeoCards } from "@/components/seo/SeoCollection";
import { allSeoKeywords } from "@/lib/seo-keywords";
import { seoLocales, type SeoLocale } from "@/lib/site-content";
import { languageAlternates, localizedCopy, SITE_NAME } from "@/lib/seo";
import { getPageContent, getSeoAirports } from "@/lib/cms/read";
import { getMessages } from "@/lib/i18n";

export function generateStaticParams() {
  return seoLocales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params: { lang } }: { params: { lang: SeoLocale } }): Promise<Metadata> {
  const copy = await getMessages(lang);
  const pageContent = await getPageContent("page_havalimani-transferi", lang);

  const title = pageContent?.title || copy.airportTransfer;
  const description = pageContent?.body || "Türkiye'nin tüm büyük havalimanlarından otellere, tatil beldelerine, kliniklere ve şehir merkezlerine özel VIP transfer.";

  return {
    title: `${title} | ${SITE_NAME}`,
    description,
    keywords: allSeoKeywords.filter((key) => key.includes("airport") || key.includes("havalimani")),
    alternates: { canonical: `/${lang}/havalimani-transferi`, languages: languageAlternates("havalimani-transferi") },
  };
}

export default async function AirportsPage({ params: { lang } }: { params: { lang: SeoLocale } }) {
  const airports = await getSeoAirports(lang);
  const pageContent = await getPageContent("page_havalimani-transferi", lang);
  const copy = await getMessages(lang);

  const title = pageContent?.title || copy.airportTransfer;
  const description = pageContent?.body || "Türkiye'nin tüm büyük havalimanlarından otellere, tatil beldelerine, kliniklere ve şehir merkezlerine özel VIP transfer.";

  return (
    <SeoCollection locale={lang} breadcrumb={localizedCopy(lang).airports} title={title} description={description}>
      <SeoCards locale={lang} hrefBase="havalimani-transferi" items={airports.map((item) => ({ slug: item.slug, title: item.name, description: item.description, meta: `${item.city} · ${item.code}` }))} />
    </SCollection>
  );
}
