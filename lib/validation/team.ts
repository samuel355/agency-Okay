import { z } from "zod";

export const teamMemberFormSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(120),
  slug: z.string().trim().min(2, "Slug is required").max(160).regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers, and hyphens only"),
  role: z.string().trim().min(2, "Role is required"),
  department: z.string().trim().min(2, "Department is required"),
  bio: z.string().trim().min(10, "Add a short bio"),
  qualifications: z.string().trim().optional(),
  specializations: z.string().trim().optional(),
  yearsExperience: z.coerce.number().int().nonnegative().optional().or(z.nan().transform(() => undefined)),
  email: z.string().trim().email().optional().or(z.literal("")),
  phone: z.string().trim().optional(),
  photoUrl: z.string().trim().url("Enter a valid image URL"),
  linkedinUrl: z.string().trim().url().optional().or(z.literal("")),
  twitterUrl: z.string().trim().url().optional().or(z.literal("")),
  isLeadership: z.union([z.literal("on"), z.literal("")]).optional(),
  agentId: z.string().trim().optional()
});
