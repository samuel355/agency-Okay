"use server";

import { prisma } from "@/lib/db/client";
import { careerApplicationSchema } from "@/lib/validation/career";

export interface CareerApplicationFormState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string[]>;
}

export async function submitCareerApplication(
  careerId: string,
  _prevState: CareerApplicationFormState,
  formData: FormData
): Promise<CareerApplicationFormState> {
  const parsed = careerApplicationSchema.safeParse({
    applicantName: formData.get("applicantName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    resumeUrl: formData.get("resumeUrl"),
    coverLetter: formData.get("coverLetter")
  });

  if (!parsed.success) {
    return { status: "error", fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const career = await prisma.career.findUnique({ where: { id: careerId } });
  if (!career || career.status !== "OPEN") {
    return { status: "error", message: "This role is no longer accepting applications." };
  }

  await prisma.careerApplication.create({
    data: {
      careerId,
      applicantName: parsed.data.applicantName,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      resumeUrl: parsed.data.resumeUrl,
      coverLetter: parsed.data.coverLetter || null
    }
  });

  return { status: "success", message: "Your application has been received. We'll be in touch if there's a match." };
}
