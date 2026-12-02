import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export interface AuthenticatedAdmin {
  id: number;
  name: string;
  email: string;
}

export async function getVerifiedAdminSession(): Promise<AuthenticatedAdmin | null> {
  const session = await auth();
  const rawId = session?.user?.id;
  if (!rawId) return null;

  const adminId = Number.parseInt(rawId, 10);
  if (!Number.isFinite(adminId) || adminId <= 0) return null;

  const admin = await prisma.admin.findUnique({
    where: { id: adminId },
    select: {
      id: true,
      name: true,
      email: true,
    },
  });

  return admin;
}

export async function requireAdminSession(): Promise<AuthenticatedAdmin> {
  const admin = await getVerifiedAdminSession();
  if (!admin) {
    throw new Error("UNAUTHORIZED");
  }
  return admin;
}
