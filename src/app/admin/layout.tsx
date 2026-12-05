import React from "react";
import { redirect } from "next/navigation";
import { requireAdminSession } from "@/lib/auth/guards";
import { AdminLayout } from "@/components/admin/nextadmin/AdminLayout";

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
  if (!session) redirect("/admin/giris");

  return <AdminLayout>{children}</AdminLayout>;
}
