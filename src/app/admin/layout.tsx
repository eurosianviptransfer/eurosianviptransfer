import { redirect } from "next/navigation";
import { AdminLayout } from "@/components/admin/nextadmin/AdminLayout";
import { requireAdminSession } from "@/lib/auth/guards";

export const metadata = {
  title: "Eurosia VIP Transfer - Admin Suite",
  description: "Eurosia VIP Transfer Yönetim ve CMS Paneli",
};

export default async function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAdminSession();
  if (!session) {
    redirect("/giris");
  }

  return <AdminLayout>{children}</AdminLayout>;
}
