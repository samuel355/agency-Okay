import { prisma } from "@/lib/db/client";

export async function getSiteSettings() {
  const settings = await prisma.siteSetting.findUnique({ where: { id: "singleton" } });
  if (!settings) {
    throw new Error("Site settings have not been seeded yet.");
  }
  return settings;
}

export async function getOfficeLocations() {
  return prisma.officeLocation.findMany({ orderBy: { sortOrder: "asc" } });
}

export async function getDepartmentContacts() {
  return prisma.departmentContact.findMany({ orderBy: { sortOrder: "asc" } });
}

export async function getPartners() {
  return prisma.partner.findMany({ orderBy: { sortOrder: "asc" } });
}

export async function getTestimonials(featuredOnly = false) {
  return prisma.testimonial.findMany({
    where: featuredOnly ? { isFeatured: true } : undefined,
    orderBy: { sortOrder: "asc" }
  });
}
