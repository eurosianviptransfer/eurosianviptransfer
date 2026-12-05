import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdminSession } from "@/lib/auth/guards";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Admin girişi gerekli." }, { status: 401 });

  const users = await prisma.user.findMany({
    where: { role: "ADMIN" },
    select: { id: true, name: true, email: true, active: true, createdAt: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ users });
}

export async function POST(req: NextRequest) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Admin girişi gerekli." }, { status: 401 });

  const body = await req.json().catch(() => null);
  const name = String(body?.name ?? "").trim();
  const email = String(body?.email ?? "").trim().toLowerCase();
  if (!name || !email) return NextResponse.json({ error: "Ad ve e-posta gerekli." }, { status: 400 });

  try {
    const user = await prisma.user.create({
      data: { role: "ADMIN", name, email, active: true },
      select: { id: true, name: true, email: true, active: true, createdAt: true },
    });
    return NextResponse.json({ user }, { status: 201 });
  } catch (error: any) {
    if (error?.code === "P2002") return NextResponse.json({ error: "Bu e-posta zaten kayıtlı." }, { status: 409 });
    return NextResponse.json({ error: "Yönetici oluşturulamadı." }, { status: 500 });
  }
}
