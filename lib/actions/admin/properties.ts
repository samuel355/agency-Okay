"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db/client";
import { requireRole } from "@/lib/auth/guards";
import { propertyFormSchema } from "@/lib/validation/property";

export interface AdminFormState {
  error?: string;
  fieldErrors?: Record<string, string[]>;
}

function parsePropertyForm(formData: FormData) {
  return propertyFormSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    description: formData.get("description"),
    listingType: formData.get("listingType"),
    propertyType: formData.get("propertyType"),
    status: formData.get("status"),
    price: formData.get("price"),
    bedrooms: formData.get("bedrooms"),
    bathrooms: formData.get("bathrooms"),
    parkingSpaces: formData.get("parkingSpaces"),
    floorAreaSqm: formData.get("floorAreaSqm"),
    landSizeSqm: formData.get("landSizeSqm"),
    yearBuilt: formData.get("yearBuilt"),
    furnishingStatus: formData.get("furnishingStatus"),
    floorPlanUrl: formData.get("floorPlanUrl"),
    videoUrl: formData.get("videoUrl"),
    virtualTourUrl: formData.get("virtualTourUrl"),
    address: formData.get("address"),
    lat: formData.get("lat"),
    lng: formData.get("lng"),
    nearbyLandmarks: formData.get("nearbyLandmarks"),
    isFeatured: formData.get("isFeatured"),
    locationId: formData.get("locationId"),
    agentId: formData.get("agentId"),
    amenityIds: formData.getAll("amenityIds"),
    imageUrls: formData.get("imageUrls")
  });
}

export async function createProperty(_prevState: AdminFormState, formData: FormData): Promise<AdminFormState> {
  await requireRole("ADMIN");
  const parsed = parsePropertyForm(formData);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const existing = await prisma.property.findUnique({ where: { slug: parsed.data.slug } });
  if (existing) {
    return { fieldErrors: { slug: ["A property with this slug already exists."] } };
  }

  const imageUrls = (parsed.data.imageUrls ?? "").split("\n").map((u) => u.trim()).filter(Boolean);
  const landmarks = (parsed.data.nearbyLandmarks ?? "").split(",").map((l) => l.trim()).filter(Boolean);

  await prisma.property.create({
    data: {
      title: parsed.data.title,
      slug: parsed.data.slug,
      description: parsed.data.description,
      listingType: parsed.data.listingType,
      propertyType: parsed.data.propertyType,
      status: parsed.data.status,
      price: parsed.data.price,
      bedrooms: parsed.data.bedrooms,
      bathrooms: parsed.data.bathrooms,
      parkingSpaces: parsed.data.parkingSpaces,
      floorAreaSqm: parsed.data.floorAreaSqm,
      landSizeSqm: parsed.data.landSizeSqm,
      yearBuilt: parsed.data.yearBuilt,
      furnishingStatus: parsed.data.furnishingStatus || undefined,
      floorPlanUrl: parsed.data.floorPlanUrl || undefined,
      videoUrl: parsed.data.videoUrl || undefined,
      virtualTourUrl: parsed.data.virtualTourUrl || undefined,
      address: parsed.data.address,
      lat: parsed.data.lat,
      lng: parsed.data.lng,
      nearbyLandmarks: landmarks,
      isFeatured: parsed.data.isFeatured === "on",
      locationId: parsed.data.locationId,
      agentId: parsed.data.agentId || undefined,
      publishedAt: new Date(),
      amenities: { connect: (parsed.data.amenityIds ?? []).map((id) => ({ id })) },
      images: { create: imageUrls.map((url, index) => ({ url, alt: parsed.data.title, sortOrder: index, isCover: index === 0 })) }
    }
  });

  revalidatePath("/dashboard/admin/properties");
  redirect("/dashboard/admin/properties");
}

export async function updateProperty(id: string, _prevState: AdminFormState, formData: FormData): Promise<AdminFormState> {
  await requireRole("ADMIN");
  const parsed = parsePropertyForm(formData);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const existing = await prisma.property.findUnique({ where: { slug: parsed.data.slug } });
  if (existing && existing.id !== id) {
    return { fieldErrors: { slug: ["A property with this slug already exists."] } };
  }

  const landmarks = (parsed.data.nearbyLandmarks ?? "").split(",").map((l) => l.trim()).filter(Boolean);

  await prisma.property.update({
    where: { id },
    data: {
      title: parsed.data.title,
      slug: parsed.data.slug,
      description: parsed.data.description,
      listingType: parsed.data.listingType,
      propertyType: parsed.data.propertyType,
      status: parsed.data.status,
      price: parsed.data.price,
      bedrooms: parsed.data.bedrooms,
      bathrooms: parsed.data.bathrooms,
      parkingSpaces: parsed.data.parkingSpaces,
      floorAreaSqm: parsed.data.floorAreaSqm,
      landSizeSqm: parsed.data.landSizeSqm,
      yearBuilt: parsed.data.yearBuilt,
      furnishingStatus: parsed.data.furnishingStatus || null,
      floorPlanUrl: parsed.data.floorPlanUrl || null,
      videoUrl: parsed.data.videoUrl || null,
      virtualTourUrl: parsed.data.virtualTourUrl || null,
      address: parsed.data.address,
      lat: parsed.data.lat,
      lng: parsed.data.lng,
      nearbyLandmarks: landmarks,
      isFeatured: parsed.data.isFeatured === "on",
      locationId: parsed.data.locationId,
      agentId: parsed.data.agentId || null,
      amenities: { set: (parsed.data.amenityIds ?? []).map((amenityId) => ({ id: amenityId })) }
    }
  });

  revalidatePath("/dashboard/admin/properties");
  revalidatePath(`/properties/${parsed.data.slug}`);
  redirect("/dashboard/admin/properties");
}

export async function deleteProperty(id: string) {
  await requireRole("ADMIN");
  await prisma.property.delete({ where: { id } });
  revalidatePath("/dashboard/admin/properties");
}
