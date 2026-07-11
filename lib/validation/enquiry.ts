import { z } from "zod";

export const contactEnquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(120),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),
  phone: z.string().trim().max(20).optional().or(z.literal("")),
  subject: z.string().trim().min(3, "Add a short subject").max(160),
  message: z.string().trim().min(10, "Tell us a bit more about your enquiry").max(2000),
  // honeypot field — real users never fill this in
  company: z.string().max(0, "").optional().or(z.literal(""))
});

export type ContactEnquiryInput = z.infer<typeof contactEnquirySchema>;
