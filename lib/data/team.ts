import { prisma } from "@/lib/db/client";

export async function getTeamMembers() {
  return prisma.teamMember.findMany({ orderBy: { sortOrder: "asc" } });
}

export async function getLeadershipTeam() {
  return prisma.teamMember.findMany({ where: { isLeadership: true }, orderBy: { sortOrder: "asc" } });
}

export async function getTeamMemberBySlug(slug: string) {
  return prisma.teamMember.findUnique({
    where: { slug },
    include: {
      agent: {
        include: {
          properties: { where: { status: "AVAILABLE" }, take: 3, include: { location: true, images: true } },
          lands: { where: { status: "AVAILABLE" }, take: 3, include: { location: true, images: true } }
        }
      }
    }
  });
}

export async function getTeamMemberSlugs() {
  const members = await prisma.teamMember.findMany({ select: { slug: true } });
  return members.map((member) => member.slug);
}
