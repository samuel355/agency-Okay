import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/db/client";
import { PAGE_SIZE, type PropertyFilters } from "@/lib/validation/listing-filters";

export async function getProperties(filters: PropertyFilters) {
  const page = filters.page ?? 1;

  const where: Prisma.PropertyWhereInput = {
    status: filters.status ? (filters.status as Prisma.EnumListingStatusFilter["equals"]) : { not: "ARCHIVED" },
    listingType: filters.listingType,
    propertyType: filters.propertyType as Prisma.EnumPropertyTypeFilter["equals"] | undefined,
    furnishingStatus: filters.furnishingStatus as Prisma.EnumFurnishingStatusNullableFilter["equals"] | undefined,
    bedrooms: filters.minBedrooms ? { gte: filters.minBedrooms } : undefined,
    bathrooms: filters.minBathrooms ? { gte: filters.minBathrooms } : undefined,
    location: filters.location ? { slug: filters.location } : undefined,
    price: {
      gte: filters.minPrice ?? undefined,
      lte: filters.maxPrice ?? undefined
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

  const orderBy: Prisma.PropertyOrderByWithRelationInput =
    filters.sort === "price_asc"
      ? { price: "asc" }
      : filters.sort === "price_desc"
        ? { price: "desc" }
        : { createdAt: "desc" };

  const [items, total] = await Promise.all([
    prisma.property.findMany({
      where,
      orderBy,
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
      include: { location: true, images: { orderBy: { sortOrder: "asc" } }, agent: { include: { user: true } } }
    }),
    prisma.property.count({ where })
  ]);

  return { items, total, page, pageSize: PAGE_SIZE, totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)) };
}

export async function getAllPropertyMarkers(filters: PropertyFilters) {
  const where: Prisma.PropertyWhereInput = {
    status: filters.status ? (filters.status as Prisma.EnumListingStatusFilter["equals"]) : { not: "ARCHIVED" },
    listingType: filters.listingType,
    location: filters.location ? { slug: filters.location } : undefined
  };
  return prisma.property.findMany({
    where,
    select: { id: true, slug: true, title: true, price: true, lat: true, lng: true, images: { take: 1, orderBy: { sortOrder: "asc" } } },
    take: 200
  });
}

export async function getPropertyBySlug(slug: string) {
  return prisma.property.findUnique({
    where: { slug },
    include: {
      location: true,
      images: { orderBy: { sortOrder: "asc" } },
      amenities: true,
      agent: { include: { user: true } }
    }
  });
}

export async function getRelatedProperties(locationId: string, excludeId: string) {
  return prisma.property.findMany({
    where: { locationId, id: { not: excludeId }, status: { not: "ARCHIVED" } },
    take: 3,
    include: { location: true, images: { orderBy: { sortOrder: "asc" } }, agent: { include: { user: true } } }
  });
}

export async function getPropertySlugs() {
  const properties = await prisma.property.findMany({ select: { slug: true } });
  return properties.map((property) => property.slug);
}
