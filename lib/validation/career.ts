import { z } from "zod";

export const careerApplicationSchema = z.object({
  applicantName: z.string().trim().min(2, "Enter your full name").max(120),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),
  phone: z.string().trim().max(20).optional().or(z.literal("")),
  resumeUrl: z.string().trim().min(1, "Add a link to your CV or resume").url("Enter a valid URL"),
  coverLetter: z.string().trim().max(2000).optional().or(z.literal(""))
});

export type CareerApplicationInput = z.infer<typeof careerApplicationSchema>;
