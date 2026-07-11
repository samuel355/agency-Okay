import { prisma } from "@/lib/db/client";

export async function getGeneralFaqs() {
  return prisma.faq.findMany({ where: { category: "general" }, orderBy: { sortOrder: "asc" } });
}

export async function getFaqsByCategory(category: string) {
  return prisma.faq.findMany({ where: { category }, orderBy: { sortOrder: "asc" } });
}
