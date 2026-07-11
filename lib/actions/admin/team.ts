"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db/client";
import { requireRole } from "@/lib/auth/guards";
import { teamMemberFormSchema } from "@/lib/validation/team";
import type { AdminFormState } from "./properties";

function parseTeamForm(formData: FormData) {
  return teamMemberFormSchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug"),
    role: formData.get("role"),
    department: formData.get("department"),
    bio: formData.get("bio"),
    qualifications: formData.get("qualifications"),
    specializations: formData.get("specializations"),
    yearsExperience: formData.get("yearsExperience"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    photoUrl: formData.get("photoUrl"),
    linkedinUrl: formData.get("linkedinUrl"),
    twitterUrl: formData.get("twitterUrl"),
    isLeadership: formData.get("isLeadership"),
    agentId: formData.get("agentId")
  });
}

export async function createTeamMember(_prevState: AdminFormState, formData: FormData): Promise<AdminFormState> {
  await requireRole("ADMIN");
  const parsed = parseTeamForm(formData);
  if (!parsed.success) return { fieldErrors: parsed.error.flatten().fieldErrors };

  const existing = await prisma.teamMember.findUnique({ where: { slug: parsed.data.slug } });
  if (existing) return { fieldErrors: { slug: ["A team member with this slug already exists."] } };

  await prisma.teamMember.create({
    data: {
      name: parsed.data.name,
      slug: parsed.data.slug,
      role: parsed.data.role,
      department: parsed.data.department,
      bio: parsed.data.bio,
      qualifications: (parsed.data.qualifications ?? "").split(",").map((v) => v.trim()).filter(Boolean),
      specializations: (parsed.data.specializations ?? "").split(",").map((v) => v.trim()).filter(Boolean),
      yearsExperience: parsed.data.yearsExperience,
      email: parsed.data.email || undefined,
      phone: parsed.data.phone || undefined,
      photoUrl: parsed.data.photoUrl,
      linkedinUrl: parsed.data.linkedinUrl || undefined,
      twitterUrl: parsed.data.twitterUrl || undefined,
      isLeadership: parsed.data.isLeadership === "on",
      agentId: parsed.data.agentId || undefined
    }
  });

  revalidatePath("/dashboard/admin/team");
  redirect("/dashboard/admin/team");
}

export async function updateTeamMember(id: string, _prevState: AdminFormState, formData: FormData): Promise<AdminFormState> {
  await requireRole("ADMIN");
  const parsed = parseTeamForm(formData);
  if (!parsed.success) return { fieldErrors: parsed.error.flatten().fieldErrors };

  const existing = await prisma.teamMember.findUnique({ where: { slug: parsed.data.slug } });
  if (existing && existing.id !== id) return { fieldErrors: { slug: ["A team member with this slug already exists."] } };

  await prisma.teamMember.update({
    where: { id },
    data: {
      name: parsed.data.name,
      slug: parsed.data.slug,
      role: parsed.data.role,
      department: parsed.data.department,
      bio: parsed.data.bio,
      qualifications: (parsed.data.qualifications ?? "").split(",").map((v) => v.trim()).filter(Boolean),
      specializations: (parsed.data.specializations ?? "").split(",").map((v) => v.trim()).filter(Boolean),
      yearsExperience: parsed.data.yearsExperience,
      email: parsed.data.email || null,
      phone: parsed.data.phone || null,
      photoUrl: parsed.data.photoUrl,
      linkedinUrl: parsed.data.linkedinUrl || null,
      twitterUrl: parsed.data.twitterUrl || null,
      isLeadership: parsed.data.isLeadership === "on",
      agentId: parsed.data.agentId || null
    }
  });

  revalidatePath("/dashboard/admin/team");
  revalidatePath(`/team/${parsed.data.slug}`);
  redirect("/dashboard/admin/team");
}

export async function deleteTeamMember(id: string) {
  await requireRole("ADMIN");
  await prisma.teamMember.delete({ where: { id } });
  revalidatePath("/dashboard/admin/team");
}
