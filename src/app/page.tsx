import HomePageClient from "@/components/home/HomePageClient";
import { cookies } from "next/headers";
import { getPageContent, getSiteLogoUrl } from "@/lib/cms/read";

// Revalidate periodically so logo/settings changes made in /admin show up
// without needing a full redeploy.
export const revalidate = 300;

export default async function HomePage() {
  const logoUrl = await getSiteLogoUrl();
  const cookieStore = await cookies();
  const locale = cookieStore.get("ev-locale")?.value?.toLowerCase() || "tr";
  const cmsAbout = await getPageContent("hakkimizda", locale);
  return <HomePageClient logoUrl={logoUrl} cmsAbout={cmsAbout} />;
}
