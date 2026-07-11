"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db/client";
import { getOptionalSession } from "@/lib/auth/guards";

export interface ToggleResult {
  status: "added" | "removed" | "unauthenticated";
}

export async function toggleFavorite(input: { propertyId?: string; landId?: string; path: string }): Promise<ToggleResult> {
  const session = await getOptionalSession();
  if (!session) {
    return { status: "unauthenticated" };
  }

  const where = input.propertyId
    ? { userId_propertyId: { userId: session.sub, propertyId: input.propertyId } }
    : { userId_landId: { userId: session.sub, landId: input.landId! } };

  const existing = await prisma.favorite.findUnique({ where });

  if (existing) {
    await prisma.favorite.delete({ where: { id: existing.id } });
    revalidatePath(input.path);
    return { status: "removed" };
  }

  await prisma.favorite.create({
    data: { userId: session.sub, propertyId: input.propertyId, landId: input.landId }
  });
  revalidatePath(input.path);
  return { status: "added" };
}

export async function getFavoriteIds(userId: string) {
  const favorites = await prisma.favorite.findMany({ where: { userId }, select: { propertyId: true, landId: true } });
  return {
    propertyIds: new Set(favorites.map((f) => f.propertyId).filter(Boolean) as string[]),
    landIds: new Set(favorites.map((f) => f.landId).filter(Boolean) as string[])
  };
}
