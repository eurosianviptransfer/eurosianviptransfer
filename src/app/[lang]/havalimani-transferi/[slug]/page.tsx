import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { seoLocales, type SeoLocale } from "@/lib/site-content";
import { getSeoAirportBySlug, getSeoAirports } from "@/lib/cms/read";
import { SITE_NAME, languageAlternates, localizedCopy } from "@/lib/seo";
import { SeoDetail } from "@/components/seo/SeoDetail";

export async function generateStaticParams() {
  const params: { lang: string; slug: string }[] = [];
  for (const lang of seoLocales) {
    const airports = await getSeoAirports(lang);
    for (const airport of airports) {
      params.push({ lang, slug: airport.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: { params: { lang: SeoLocale; slug: string } }): Promise<Metadata> {
  const airport = await getSeoAirportBySlug(params.slug, params.lang);
  if (!airport) return { title: `Not Found | ${SITE_NAME}` };

  const title = `${airport.name} VIP Transfer | ${SITE_NAME}`;
  const description = airport.description || `Profesyonel şoförlerimizle ${airport.name}'dan ${airport.city} ve çevresine konforlu VIP transfer hizmeti.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/${params.lang}/havalimani-transferi/${params.slug}`,
      languages: languageAlternates(`havalimani-transferi/${params.slug}`),
    },
    openGraph: {
      title,
      description,
    },
  };
}

export default async function AirportDetailPage({ params }: { params: { lang: SeoLocale; slug: string } }) {
  const airport = await getSeoAirportBySlug(params.slug, params.lang);

  if (!airport) {
    notFound();
  }

  const copy = localizedCopy(params.lang);

  return (
    <SeoDetail locale={params.lang} parentPath="havalimani-transferi" parentLabel={copy.airports} title={airport.name} description={airport.description || ""}>
      <div className="prose">
        <p>{airport.description}</p>
        <p>Eurosian VIP Transfer olarak, {airport.name} geliş ve gidişlerinizde size özel, konforlu ve güvenli bir ulaşım deneyimi sunuyoruz. Uçuşunuzu takip ediyor, tam zamanında sizi karşılıyor ve gideceğiniz yere sorunsuzca ulaştırıyoruz.</p>
      </div>
    </SDetail>
  );
}
