import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/config";
import { prisma } from "@/lib/db";
import { OperationsDashboard, type OperationsJob } from "@/components/operations/OperationsDashboard";
import { OnlineTracker } from "@/components/OnlineTracker";
import { ProfileSettingsCard } from "@/components/profile/ProfileSettingsCard";

export const dynamic = "force-dynamic";

export default async function DriverPage() {
  const session = await getServerSession(authOptions);
  const driverId = session?.user.id;
  if (!driverId) return null;

  type DriverBooking = Awaited<ReturnType<typeof prisma.booking.findMany>>[number] & {
    greeter?: { name: string } | null;
    vehicle?: { plate: string } | null;
  };

  let jobs = [] as DriverBooking[];
  let dbError: string | null = null;

  try {
    jobs = await prisma.booking.findMany({
      where: { driverId },
      include: { greeter: { select: { name: true } }, vehicle: { select: { plate: true } } },
      orderBy: { scheduledAt: "asc" },
      take: 250,
    }) as DriverBooking[];
  } catch (error: any) {
    console.error("Driver page database error:", error);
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
    greeter: job.greeter,
    vehicle: job.vehicle,
  }));

  return (
    <>
      {/* Şoför sisteme girdiğinde admin paneline aktiflik sinyali gönderir */}
      <OnlineTracker currentUserId={driverId} />
      {dbError ? (
        <main className="ev-page">
          <div className="ev-eyebrow">Veritabanı bağlantısı yok</div>
          <h1 className="ev-h1">Görev listesi şu anda açılamıyor</h1>
          <div className="ev-card" style={{ marginTop: 12 }}>
            <p className="ev-muted">Sistem şu anda veri kaynağına bağlanamıyor. Lütfen sayfayı yenileyin veya daha sonra tekrar deneyin.</p>
          </div>
        </main>
      ) : (
        <OperationsDashboard role="DRIVER" name={session?.user?.name || "Şoför"} jobs={serializedJobs} />
      )}
      <ProfileSettingsCard />
    </>
  );
}
