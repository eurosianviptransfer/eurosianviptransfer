import { getServerSession } from "next-auth";
import { authOptions } from "./config";
import { isAdminRole, isStaffRole, isSuperAdminRole } from "./roles";

export async function requireAdminSession() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user || (session as any).error || !isAdminRole(session.user.role)) return null;
  return session;
}

export async function requireSuperAdminSession() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user || (session as any).error || !isSuperAdminRole(session.user.role)) return null;
  return session;
}

export async function requireDriverSession() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user || (session as any).error || session.user.role !== "DRIVER") return null;
  return session;
}

export async function requireGreeterSession() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user || (session as any).error || session.user.role !== "GREETER") return null;
  return session;
}

export async function requireStaffSession() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user || (session as any).error || !isStaffRole(session.user.role)) return null;
  return session;
}
