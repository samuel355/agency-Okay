"use server";

import { z } from "zod";
import { prisma } from "@/lib/db/client";

export interface NewsletterState {
  status: "idle" | "success" | "error";
  message?: string;
}

const emailSchema = z.string().trim().min(1).email();

export async function subscribeToNewsletter(_prevState: NewsletterState, formData: FormData): Promise<NewsletterState> {
  const parsed = emailSchema.safeParse(formData.get("email"));
  if (!parsed.success) {
    return { status: "error", message: "Enter a valid email address." };
  }

  await prisma.newsletterSubscriber.upsert({
    where: { email: parsed.data },
    update: { isActive: true },
    create: { email: parsed.data }
  });

  return { status: "success", message: "You're subscribed. Watch your inbox for market insights." };
}
