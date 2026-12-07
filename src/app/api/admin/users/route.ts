import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdminSession } from "@/lib/auth/guards";
import { ADMIN_ROLES } from "@/lib/auth/roles";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Admin girişi gerekli." }, { status: 401 });
  }

  const users = await prisma.user.findMany({
    where: {
      role: { in: ADMIN_ROLES },
    },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      active: true,
      createdAt: true,
    },
  });

  return NextResponse.json({ users: users.map((user) => ({
    ...user,
    status: user.active ? "ACTIVE" : "INACTIVE",
    email: user.email ?? "(no email)",
  })) });
}
