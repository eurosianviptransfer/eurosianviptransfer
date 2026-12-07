import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/config";
import { prisma } from "@/lib/db";
import { OperationsDashboard, type OperationsJob } from "@/components/operations/OperationsDashboard";
import { OnlineTracker } from "@/components/OnlineTracker";
import { ProfileSettingsCard } from "@/components/profile/ProfileSettingsCard";

export const dynamic = "force-dynamic";

export default async function GreeterPage() {
  const session = await getServerSession(authOptions);
  const greeterId = session?.user.id;
  if (!greeterId) return null;
  
  type GreeterBooking = Awaited<ReturnType<typeof prisma.booking.findMany>>[number] & {
    driver?: { name: string } | null;
    vehicle?: { plate: string } | null;
  };

  let jobs = [] as GreeterBooking[];
  let dbError: string | null = null;

  try {
    jobs = await prisma.booking.findMany({
      where: { greeterId },
      include: { driver: { select: { name: true } }, vehicle: { select: { plate: true } } },
      orderBy: { scheduledAt: "asc" },
      take: 250,
    }) as GreeterBooking[];
  } catch (error: any) {
    console.error("Greeter page database error:", error);
    dbError = error?.message ?? String(error);
  }

  const serializedJobs: OperationsJob[] = jobs.map((job) => ({
    id: job.id,
    code: job.code,
    guestName: job.guestName,
    destinationText: job.destinationText,
    regionName: job.regionName,
    flightNumber: job.flightNumber,
    scheduledAt: job.scheduledAt.toISOString(),
    status: job.status,
    vehicleSize: job.vehicleSize,
    driver: job.driver,
    vehicle: job.vehicle,
  }));

  return (
    <>
      {/* Arka planda 30 saniyede bir admin paneline aktiflik sinyali gönderir */}
      <OnlineTracker currentUserId={greeterId} />
      {dbError ? (
        <main className="ev-page">
          <div className="ev-eyebrow">Veritabanı bağlantısı yok</div>
          <h1 className="ev-h1">Görev listesi şu anda açılamıyor</h1>
          <div className="ev-card" style={{ marginTop: 12 }}>
            <p className="ev-muted">Sistem şu anda veri kaynağına bağlanamıyor. Lütfen sayfayı yenileyin veya daha sonra tekrar deneyin.</p>
          </div>
        </main>
      ) : (
        <OperationsDashboard role="GREETER" name={session?.user?.name || "Karşılamacı"} jobs={serializedJobs} />
      )}
      <ProfileSettingsCard />
    </>
  );
}
