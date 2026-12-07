import type { Metadata } from "next";
import { getPageContent } from "@/lib/cms/read";
import { getMessages, type Locale } from "@/lib/i18n";
import { ContactForm } from "@/components/home/ContactForm";

export const revalidate = 300; // 5 dakika

export async function generateMetadata({ params: { lang } }: { params: { lang: Locale } }): Promise<Metadata> {
  const cmsContent = await getPageContent("iletisim", lang);
  const copy = await getMessages(lang);

  const title = cmsContent?.title || "İletişim";
  const description = "Bize ulaşın. Sorularınız, önerileriniz veya iş birliği talepleriniz için buradayız. Eurosian VIP Transfer müşteri hizmetleri.";

  return {
    title: `${title} | ${copy.navContact}`,
    description,
    openGraph: {
      title: `${title} | ${copy.navContact}`,
      description,
    },
  };
}

export default async function IletisimPage({ params: { lang } }: { params: { lang: Locale } }) {
  const cmsContent = await getPageContent("iletisim", lang);
  const copy = await getMessages(lang);

  const fallbackContent = {
    title: "Bize Ulaşın",
    body: `
      <p>Sorularınız, önerileriniz veya transfer ihtiyaçlarınız için aşağıdaki formu doldurabilir veya doğrudan iletişim kanallarımızı kullanabilirsiniz. 7/24 hizmetinizdeyiz.</p>
      <ul>
        <li><strong>Telefon:</strong> <a href="tel:+900000000000">+90 (000) 000 00 00</a></li>
        <li><strong>Email:</strong> <a href="mailto:info@eurosianviptransfer.com">info@eurosianviptransfer.com</a></li>
        <li><strong>Adres:</strong> Antalya, Türkiye</li>
      </ul>
    `,
  };

  const content = cmsContent || fallbackContent;

  return (
    <main className="ev-page ev-page--wide">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
        <div className="ev-card">
          <h1>{content.title}</h1>
          {content.body && (
            <div className="prose" dangerouslySetInnerHTML={{ __html: content.body }} />
          )}
        </div>
        <div className="ev-card">
          <ContactForm copy={copy} />
        </div>
      </div>
    </main>
  );
}
