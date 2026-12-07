import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { ContentForm } from "@/components/admin/cms/ContentForm";

export const dynamic = "force-dynamic";

export default async function AdminCmsContentEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await prisma.contentEntry.findUnique({ where: { id } });
  if (!item) notFound();

  return (
    <div className="space-y-4 py-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mb-2">
            <Link href="/admin/cms/content" className="text-blue-600 dark:text-blue-400 hover:underline">
              İçerik Listesi
            </Link>{" "}/ {item.title || item.key}
          </div>
          <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">İçeriği Düzenle</div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">{item.key} · {item.locale.toUpperCase()}</p>
        </div>
      </div>

      <ContentForm
        initial={{
          id: item.id,
          key: item.key,
          locale: item.locale,
          type: item.type,
          title: item.title,
          body: item.body,
          slug: item.slug,
          published: item.published,
          sortOrder: item.sortOrder,
        }}
        returnPath="/admin/cms/content"
      />
    </div>
  );
}
