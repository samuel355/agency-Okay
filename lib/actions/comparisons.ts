"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db/client";
import { getOptionalSession } from "@/lib/auth/guards";
import type { ToggleResult } from "./favorites";

const MAX_COMPARISON_ITEMS = 4;

export async function toggleComparison(input: { propertyId?: string; landId?: string; path: string }): Promise<ToggleResult & { message?: string }> {
  const session = await getOptionalSession();
  if (!session) {
    return { status: "unauthenticated" };
  }

  const where = input.propertyId
    ? { userId_propertyId: { userId: session.sub, propertyId: input.propertyId } }
    : { userId_landId: { userId: session.sub, landId: input.landId! } };

  const existing = await prisma.comparisonItem.findUnique({ where });

  if (existing) {
    await prisma.comparisonItem.delete({ where: { id: existing.id } });
    revalidatePath(input.path);
    revalidatePath("/compare");
    return { status: "removed" };
  }

  const count = await prisma.comparisonItem.count({ where: { userId: session.sub } });
  if (count >= MAX_COMPARISON_ITEMS) {
    return { status: "added", message: `You can compare up to ${MAX_COMPARISON_ITEMS} listings at a time. Remove one first.` };
  }

  await prisma.comparisonItem.create({
    data: { userId: session.sub, propertyId: input.propertyId, landId: input.landId }
  });
  revalidatePath(input.path);
  revalidatePath("/compare");
  return { status: "added" };
}

export async function getComparisonIds(userId: string) {
  const items = await prisma.comparisonItem.findMany({ where: { userId }, select: { propertyId: true, landId: true } });
  return {
    propertyIds: new Set(items.map((i) => i.propertyId).filter(Boolean) as string[]),
    landIds: new Set(items.map((i) => i.landId).filter(Boolean) as string[])
  };
}

export async function removeComparisonItem(id: string) {
  const session = await getOptionalSession();
  if (!session) return;
  await prisma.comparisonItem.deleteMany({ where: { id, userId: session.sub } });
  revalidatePath("/compare");
}
