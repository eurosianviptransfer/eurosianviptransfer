import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdminSession } from "@/lib/auth/guards";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: NextRequest, { params }: Ctx) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Admin girişi gerekli." }, { status: 401 });

  const { id } = await params;
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });

  const booking = await prisma.booking.update({
    where: { id },
    data: {
      ...(typeof body.guestName === "string" && { guestName: body.guestName }),
      ...(typeof body.guestPhone === "string" && { guestPhone: body.guestPhone }),
      ...(typeof body.guestEmail === "string" && { guestEmail: body.guestEmail }),
      ...(typeof body.destinationText === "string" && { destinationText: body.destinationText }),
      ...(typeof body.passengers === "number" && { passengers: body.passengers }),
      ...(typeof body.luggage === "number" && { luggage: body.luggage }),
    },
  });
  return NextResponse.json({ booking });
}

export async function DELETE(_req: NextRequest, { params }: Ctx) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Admin girişi gerekli." }, { status: 401 });

  const { id } = await params;
  const booking = await prisma.booking.update({
    where: { id },
    data: { status: "CANCELLED" },
  });
  await prisma.bookingStatusEvent.create({
    data: { bookingId: id, status: "CANCELLED", actorRole: "ADMIN" },
  });
  return NextResponse.json({ booking });
}
