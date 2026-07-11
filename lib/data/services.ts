import { prisma } from "@/lib/db/client";

export async function getServices() {
  return prisma.service.findMany({ orderBy: { sortOrder: "asc" } });
}

export async function getFeaturedServices() {
  return prisma.service.findMany({ where: { isFeatured: true }, orderBy: { sortOrder: "asc" } });
}

export async function getServiceBySlug(slug: string) {
  return prisma.service.findUnique({
    where: { slug },
    include: {
      faqs: { orderBy: { sortOrder: "asc" } },
      related: true
    }
  });
}

export async function getServiceSlugs() {
  const services = await prisma.service.findMany({ select: { slug: true } });
  return services.map((service) => service.slug);
}
