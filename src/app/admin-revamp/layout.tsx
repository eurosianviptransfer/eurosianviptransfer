import AdminShell from '@/components/admin/AdminShell';
import { redirect } from 'next/navigation';
import { requireAdminSession } from '@/lib/auth/guards';

export const metadata = {
  title: 'Admin - Eurosian VIP Transfer (Revamp)',
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await requireAdminSession();
  if (!session) {
    redirect('/giris');
  }

  return <AdminShell>{children}</AdminShell>;
}
