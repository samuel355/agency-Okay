import { prisma } from "@/lib/db/client";

const activeStatuses = ["AVAILABLE", "RESERVED", "UNDER_OFFER"] as const;

export async function getFeaturedProperties(take = 6) {
  return prisma.property.findMany({
    where: { isFeatured: true, status: { in: [...activeStatuses] } },
    orderBy: { createdAt: "desc" },
    take,
    include: { location: true, images: { orderBy: { sortOrder: "asc" } }, agent: { include: { user: true } } }
  });
}

export async function getFeaturedLands(take = 6) {
  return prisma.land.findMany({
    where: { isFeatured: true, status: { in: [...activeStatuses] } },
    orderBy: { createdAt: "desc" },
    take,
    include: { location: true, images: { orderBy: { sortOrder: "asc" } }, agent: { include: { user: true } } }
  });
}
