import type { Metadata } from "next";
import { getPageContent } from "@/lib/cms/read";
import { getMessages, type Locale } from "@/lib/i18n";

export const revalidate = 300; // 5 dakika

export async function generateMetadata({ params: { lang } }: { params: { lang: Locale } }): Promise<Metadata> {
  const cmsContent = await getPageContent("hakkimizda", lang);
  const copy = await getMessages(lang);

  const title = cmsContent?.title || "Hakkımızda";
  const description = "Eurosian VIP Transfer olarak misyonumuz, vizyonumuz ve hizmet anlayışımız hakkında daha fazla bilgi edinin.";

  return {
    title: `${title} | ${copy.navTeam}`,
    description,
    openGraph: {
      title: `${title} | ${copy.navTeam}`,
      description,
    },
  };
}

export default async function HakkimizdaPage({ params: { lang } }: { params: { lang: Locale } }) {
  const cmsContent = await getPageContent("hakkimizda", lang);

  const fallbackContent = {
    title: "Hakkımızda",
    body: `
      <p>Eurosian VIP Transfer, Antalya merkezli olarak Akdeniz bölgesinde ve Türkiye genelinde premium transfer hizmetleri sunan lider bir markadır.</p>
      <p>Misyonumuz, her misafirimize güvenli, konforlu ve dakik bir yolculuk deneyimi yaşatmaktır. Profesyonel ekibimiz, modern filomuz ve 7/24 operasyon desteğimizle, havalimanı transferlerinden şehirlerarası yolculuklara kadar her ihtiyacınızda yanınızdayız.</p>
      <p>Kurumsal hizmet kalitesini bireysel yolculuklarınıza taşıyarak, seyahatlerinizin her anını özel kılıyoruz.</p>
    `,
  };

  const content = cmsContent || fallbackContent;

  return (
    <main className="ev-page ev-page--wide">
      <div className="ev-card">
        <h1>{content.title}</h1>
        {content.body && (
          <div className="prose" dangerouslySetInnerHTML={{ __html: content.body }} />
        )}
      </div>
    </main>
  );
}