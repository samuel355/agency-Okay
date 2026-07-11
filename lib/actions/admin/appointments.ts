"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db/client";
import { requireRole } from "@/lib/auth/guards";

export async function updateAppointmentStatus(id: string, status: string) {
  await requireRole("ADMIN", "AGENT");
  await prisma.appointment.update({ where: { id }, data: { status: status as never } });
  revalidatePath("/dashboard/admin/appointments");
  revalidatePath("/dashboard/agent/appointments");
}
