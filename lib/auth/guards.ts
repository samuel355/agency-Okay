import "server-only";
import { redirect } from "next/navigation";
import type { Role } from "@/generated/prisma/client";
import { getSession } from "./session";

export async function requireUser() {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }
  return session;
}

export async function requireRole(...roles: Role[]) {
  const session = await requireUser();
  if (!roles.includes(session.role)) {
    redirect("/unauthorized");
  }
  return session;
}

export async function getOptionalSession() {
  return getSession();
}
