import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getIntercityRouteBySlug, getIntercityRoutes } from "@/lib/cms/read";
import { getMessages, type Locale } from "@/lib/i18n";
import { BookingCard } from "@/components/booking/BookingCard";

export const revalidate = 300; // 5 dakika

export async function generateStaticParams({ params: { lang } }: { params: { lang: Locale } }) {
  const routes = await getIntercityRoutes(lang);
  return routes.map((route) => ({ slug: route.slug }));
}

export async function generateMetadata({ params: { lang, slug } }: { params: { lang: Locale; slug: string } }): Promise<Metadata> {
  const route = await getIntercityRouteBySlug(slug, lang);
  const copy = await getMessages(lang);

  if (!route) return { title: "Rota Bulunamadı" };

  const title = `${route.title} Transfer`;
  const description = `${route.title} arası konforlu ve güvenli VIP transfer hizmetleri.`;

  return {
    title: `${title} | ${copy.navIntercity}`,
    description,
    openGraph: {
      title: `${title} | ${copy.navIntercity}`,
      description,
    },
  };
}

export default async function SehirlerarasiTransferDetayPage({ params: { lang, slug } }: { params: { lang: Locale; slug: string } }) {
  const route = await getIntercityRouteBySlug(slug, lang);
  const copy = await getMessages(lang);

  if (!route) {
    notFound();
  }

  return (
    <main className="ev-page ev-page--wide">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
        <div className="ev-card">
          <h1>{route.title}</h1>
          {route.body && <div className="prose" dangerouslySetInnerHTML={{ __html: route.body }} />}
        </div>
        <div className="ev-card">
          <BookingCard copy={copy} />
        </div>
      </div>
    </main>
  );
}
