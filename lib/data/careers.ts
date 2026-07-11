import { prisma } from "@/lib/db/client";

export async function getOpenCareers() {
  return prisma.career.findMany({ where: { status: "OPEN" }, orderBy: { postedAt: "desc" } });
}

export async function getCareerBySlug(slug: string) {
  return prisma.career.findUnique({ where: { slug } });
}

export async function getCareerSlugs() {
  const careers = await prisma.career.findMany({ select: { slug: true } });
  return careers.map((career) => career.slug);
}
