import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdminSession } from "@/lib/auth/guards";

export async function GET(req: NextRequest) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Admin girişi gerekli." }, { status: 401 });

  const url = new URL(req.url);
  const key = url.searchParams.get("key") || undefined;
  const locale = url.searchParams.get("locale") || undefined;

  const where: any = {};
  if (key) where.key = key;
  if (locale) where.locale = locale;

  const items = await prisma.siteSetting.findMany({ where, orderBy: { key: "asc" } });
  return NextResponse.json({ results: items });
}

export async function POST(req: NextRequest) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Admin girişi gerekli." }, { status: 401 });

  const body = await req.json().catch(() => null);
  if (!body || !body.key || body.value === undefined) {
    return NextResponse.json({ error: "Eksik veri (key ve value gerekli)." }, { status: 400 });
  }

  const locale = body.locale || null;
  const requestedUserId = (session.user as any).id as string | undefined;
  const existingUser = requestedUserId
    ? await prisma.user.findUnique({ where: { id: requestedUserId }, select: { id: true } }).catch(() => null)
    : null;
  const userId = existingUser?.id ?? null;

  try {
    const existing = await prisma.siteSetting.findFirst({
      where: { key: body.key, locale },
    });

    const setting = existing
      ? await prisma.siteSetting.update({
          where: { id: existing.id },
          data: { value: body.value, updatedById: userId },
        })
      : await prisma.siteSetting.create({
          data: { key: body.key, locale, value: body.value, updatedById: userId },
        });

    return NextResponse.json({ setting }, { status: 201 });
  } catch (err) {
    console.error("Upsert setting error:", err);
    return NextResponse.json({ error: "Ayar kaydedilemedi." }, { status: 500 });
  }
}
