import Link from "next/link";
import { getIntercityRoutes } from "@/lib/cms/read";
import { getMessages, type Locale } from "@/lib/i18n";

export const revalidate = 300; // 5 dakika

export default async function SehirlerarasiTransferPage({ params: { lang } }: { params: { lang: Locale } }) {
  const routes = await getIntercityRoutes(lang);
  const copy = await getMessages(lang);

  return (
    <main className="ev-page">
      <h1>{copy.intercityPageTitle}</h1>
      <p>{copy.intercityPageDescription}</p>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {routes.map((route) => (
          <Link href={`/${lang}/sehirlerarasi-transfer/${route.slug}`} key={route.slug} className="ev-button ev-button--outline">
            {route.title}
          </Link>
        ))}
        {routes.length === 0 && <p>{copy.intercityNoRoutes}</p>}
      </div>
    </main>
  );
}
