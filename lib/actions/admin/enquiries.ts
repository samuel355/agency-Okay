"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db/client";
import { requireRole } from "@/lib/auth/guards";

export async function updateEnquiryStatus(id: string, status: string) {
  await requireRole("ADMIN", "AGENT");
  await prisma.enquiry.update({ where: { id }, data: { status: status as never } });
  revalidatePath("/dashboard/admin/enquiries");
  revalidatePath("/dashboard/agent/leads");
}

export async function assignEnquiryAgent(id: string, agentId: string) {
  await requireRole("ADMIN");
  await prisma.enquiry.update({ where: { id }, data: { assignedAgentId: agentId || null } });
  revalidatePath("/dashboard/admin/enquiries");
}
