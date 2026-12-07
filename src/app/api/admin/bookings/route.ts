import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdminSession } from "@/lib/auth/guards";

export async function GET(req: NextRequest) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Admin girişi gerekli." }, { status: 401 });
  }

  const url = new URL(req.url);
  const page = Math.max(Number(url.searchParams.get("page") ?? "1"), 1);
  const limit = Math.min(Math.max(Number(url.searchParams.get("limit") ?? "50"), 1), 100);
  const skip = (page - 1) * limit;

  try {
    const [bookings, total] = await Promise.all([
      prisma.booking.findMany({
        orderBy: { createdAt: "desc" },
        take: limit,
        skip,
      }),
      prisma.booking.count(),
    ]);

    return NextResponse.json({ bookings, total, page, limit });
  } catch (error) {
    console.error("GET /api/admin/bookings error:", error);
    return NextResponse.json({ error: "Rezervasyon listesi yüklenemedi." }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Admin girişi gerekli." }, { status: 401 });
  }

  try {
    const body = await req.json();
    const id = body.id;

    if (!id) {
      return NextResponse.json({ error: "Rezervasyon ID'si gerekli." }, { status: 400 });
    }

    const updateData: Record<string, unknown> = {};
    if (typeof body.customerName === "string") updateData.customerName = body.customerName;
    if (typeof body.customerPhone === "string") updateData.customerPhone = body.customerPhone;
    if (typeof body.pickupLocation === "string") updateData.pickupLocation = body.pickupLocation;
    if (typeof body.dropoffLocation === "string") updateData.dropoffLocation = body.dropoffLocation;
    if (typeof body.vehicleType === "string") updateData.vehicleType = body.vehicleType;
    if (typeof body.amount === "string") updateData.amount = body.amount;
    if (typeof body.status === "string") updateData.status = body.status;
    if (typeof body.paymentStatus === "string") updateData.paymentStatus = body.paymentStatus;

    const booking = await prisma.booking.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({ booking });
  } catch (error) {
    console.error("PATCH /api/admin/bookings error:", error);
    return NextResponse.json({ error: "Rezervasyon güncellenemedi." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Admin girişi gerekli." }, { status: 401 });
  }

  try {
    const id = new URL(req.url).searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Rezervasyon ID'si gerekli." }, { status: 400 });
    }

    await prisma.booking.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/admin/bookings error:", error);
    return NextResponse.json({ error: "Rezervasyon silinemedi." }, { status: 500 });
  }
}
