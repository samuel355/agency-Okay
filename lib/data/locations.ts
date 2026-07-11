import { prisma } from "@/lib/db/client";

export async function getFeaturedLocations() {
  return prisma.location.findMany({ where: { isFeatured: true }, orderBy: { name: "asc" } });
}

export async function getLocations() {
  return prisma.location.findMany({ orderBy: { name: "asc" } });
}

export async function getLocationBySlug(slug: string) {
  return prisma.location.findUnique({ where: { slug } });
}
