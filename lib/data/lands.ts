import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/db/client";
import { PAGE_SIZE, type LandFilters } from "@/lib/validation/listing-filters";

export async function getLands(filters: LandFilters) {
  const page = filters.page ?? 1;

  const where: Prisma.LandWhereInput = {
    status: filters.status ? (filters.status as Prisma.EnumListingStatusFilter["equals"]) : { not: "ARCHIVED" },
    zoningType: filters.zoningType as Prisma.EnumZoningTypeFilter["equals"] | undefined,
    documentationStatus: filters.documentationStatus as Prisma.EnumDocumentationStatusFilter["equals"] | undefined,
    location: filters.location ? { slug: filters.location } : undefined,
    price: {
      gte: filters.minPrice ?? undefined,
      lte: filters.maxPrice ?? undefined
    },
    sizeAcres: {
      gte: filters.minSize ?? undefined,
      lte: filters.maxSize ?? undefined
    },
    amenities: filters.amenities
      ? { some: { slug: { in: filters.amenities.split(",").filter(Boolean) } } }
      : undefined,
    OR: filters.q
      ? [
          { title: { contains: filters.q, mode: "insensitive" } },
          { address: { contains: filters.q, mode: "insensitive" } },
          { location: { name: { contains: filters.q, mode: "insensitive" } } },
          { location: { city: { contains: filters.q, mode: "insensitive" } } }
        ]
      : undefined
  };

  const orderBy: Prisma.LandOrderByWithRelationInput =
    filters.sort === "price_asc"
      ? { price: "asc" }
      : filters.sort === "price_desc"
        ? { price: "desc" }
        : filters.sort === "size_desc"
          ? { sizeAcres: "desc" }
          : { createdAt: "desc" };

  const [items, total] = await Promise.all([
    prisma.land.findMany({
      where,
      orderBy,
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
      include: { location: true, images: { orderBy: { sortOrder: "asc" } }, agent: { include: { user: true } } }
    }),
    prisma.land.count({ where })
  ]);

  return { items, total, page, pageSize: PAGE_SIZE, totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)) };
}

export async function getAllLandMarkers(filters: LandFilters) {
  const where: Prisma.LandWhereInput = {
    status: filters.status ? (filters.status as Prisma.EnumListingStatusFilter["equals"]) : { not: "ARCHIVED" },
    location: filters.location ? { slug: filters.location } : undefined
  };
  return prisma.land.findMany({
    where,
    select: { id: true, slug: true, title: true, price: true, lat: true, lng: true, images: { take: 1, orderBy: { sortOrder: "asc" } } },
    take: 200
  });
}

export async function getLandBySlug(slug: string) {
  return prisma.land.findUnique({
    where: { slug },
    include: {
      location: true,
      images: { orderBy: { sortOrder: "asc" } },
      amenities: true,
      polygonPoints: { orderBy: { sequence: "asc" } },
      agent: { include: { user: true } }
    }
  });
}

export async function getRelatedLands(locationId: string, excludeId: string) {
  return prisma.land.findMany({
    where: { locationId, id: { not: excludeId }, status: { not: "ARCHIVED" } },
    take: 3,
    include: { location: true, images: { orderBy: { sortOrder: "asc" } }, agent: { include: { user: true } } }
  });
}

export async function getLandSlugs() {
  const lands = await prisma.land.findMany({ select: { slug: true } });
  return lands.map((land) => land.slug);
}
