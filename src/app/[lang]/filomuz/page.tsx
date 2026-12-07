import type { Metadata } from "next";
import { SeoCollection } from "@/components/seo/SeoCollection";
import { FleetShowcase } from "@/components/seo/FleetShowcase";
import { seoLocales, type SeoLocale } from "@/lib/site-content";
import { SITE_NAME, languageAlternates, localizedCopy } from "@/lib/seo";
import { getPageContent } from "@/lib/cms/read";
import { getMessages } from "@/lib/i18n";

export function generateStaticParams() {
  return seoLocales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params: { lang } }: { params: { lang: SeoLocale } }): Promise<Metadata> {
  const copy = await getMessages(lang);
  const pageContent = await getPageContent("page_filomuz", lang);

  const title = pageContent?.title || copy.navFleet;
  const description = pageContent?.body || "Mercedes Maybach, Vito, Sprinter ve diğer VIP araçlarımızla Türkiye genelinde özel şoförlü transfer hizmeti.";

  return {
    title: `${title} | ${SITE_NAME}`,
    description,
    alternates: { canonical: `/${lang}/filomuz`, languages: languageAlternates("filomuz") },
  };
}

export default async function FleetPage({ params: { lang } }: { params: { lang: SeoLocale } }) {
  const pageContent = await getPageContent("page_filomuz", lang);
  const copy = await getMessages(lang);

  const title = pageContent?.title || copy.navFleet;
  const description = pageContent?.body || "Havalimanı, şehirlerarası, medikal veya kurumsal transferleriniz için doğru aracı seçin.";

  return (
    <SeoCollection locale={lang} breadcrumb={localizedCopy(lang).fleet} title={title} description={description}>
      <FleetShowcase locale={lang} />
    </SeoCollection>
  );
}
