"use server";

import { prisma } from "@/lib/db/client";
import { getOptionalSession } from "@/lib/auth/guards";
import { contactEnquirySchema } from "@/lib/validation/enquiry";

export interface EnquiryFormState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string[]>;
}

export async function submitContactEnquiry(_prevState: EnquiryFormState, formData: FormData): Promise<EnquiryFormState> {
  const parsed = contactEnquirySchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    subject: formData.get("subject"),
    message: formData.get("message"),
    company: formData.get("company")
  });

  if (!parsed.success) {
    return { status: "error", fieldErrors: parsed.error.flatten().fieldErrors };
  }

  // Honeypot: bots fill every field, including ones hidden from real users.
  if (parsed.data.company) {
    return { status: "success", message: "Thank you — your enquiry has been received." };
  }

  const session = await getOptionalSession();

  await prisma.enquiry.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      subject: parsed.data.subject,
      message: parsed.data.message,
      type: "GENERAL",
      source: "contact_form",
      userId: session?.sub
    }
  });

  return { status: "success", message: "Thank you — your enquiry has been received. Our team will respond within one business day." };
}

export async function submitListingEnquiry(
  context: { propertyId?: string; landId?: string; agentId?: string | null },
  _prevState: EnquiryFormState,
  formData: FormData
): Promise<EnquiryFormState> {
  const parsed = contactEnquirySchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    subject: formData.get("subject"),
    message: formData.get("message"),
    company: formData.get("company")
  });

  if (!parsed.success) {
    return { status: "error", fieldErrors: parsed.error.flatten().fieldErrors };
  }

  if (parsed.data.company) {
    return { status: "success", message: "Thank you — your enquiry has been received." };
  }

  const session = await getOptionalSession();

  await prisma.enquiry.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      subject: parsed.data.subject,
      message: parsed.data.message,
      type: context.propertyId ? "PROPERTY" : "LAND",
      source: context.propertyId ? "property_detail" : "land_detail",
      userId: session?.sub,
      propertyId: context.propertyId,
      landId: context.landId,
      assignedAgentId: context.agentId ?? undefined
    }
  });

  return { status: "success", message: "Thank you — your enquiry has been sent to the listing agent." };
}
