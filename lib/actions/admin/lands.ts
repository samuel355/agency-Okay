"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db/client";
import { requireRole } from "@/lib/auth/guards";
import { landFormSchema, parsePolygonPointsText } from "@/lib/validation/land";
import type { AdminFormState } from "./properties";

function parseLandForm(formData: FormData) {
  return landFormSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    description: formData.get("description"),
    zoningType: formData.get("zoningType"),
    status: formData.get("status"),
    documentationStatus: formData.get("documentationStatus"),
    price: formData.get("price"),
    sizeAcres: formData.get("sizeAcres"),
    sizeSqm: formData.get("sizeSqm"),
    plotDimensions: formData.get("plotDimensions"),
    address: formData.get("address"),
    lat: formData.get("lat"),
    lng: formData.get("lng"),
    nearbyLandmarks: formData.get("nearbyLandmarks"),
    isFeatured: formData.get("isFeatured"),
    locationId: formData.get("locationId"),
    agentId: formData.get("agentId"),
    amenityIds: formData.getAll("amenityIds"),
    imageUrls: formData.get("imageUrls"),
    polygonPoints: formData.get("polygonPoints")
  });
}

export async function createLand(_prevState: AdminFormState, formData: FormData): Promise<AdminFormState> {
  await requireRole("ADMIN");
  const parsed = parseLandForm(formData);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const existing = await prisma.land.findUnique({ where: { slug: parsed.data.slug } });
  if (existing) {
    return { fieldErrors: { slug: ["A land parcel with this slug already exists."] } };
  }

  const imageUrls = (parsed.data.imageUrls ?? "").split("\n").map((u) => u.trim()).filter(Boolean);
  const landmarks = (parsed.data.nearbyLandmarks ?? "").split(",").map((l) => l.trim()).filter(Boolean);
  const polygonPoints = parsePolygonPointsText(parsed.data.polygonPoints);

  await prisma.land.create({
    data: {
      title: parsed.data.title,
      slug: parsed.data.slug,
      description: parsed.data.description,
      zoningType: parsed.data.zoningType,
      status: parsed.data.status,
      documentationStatus: parsed.data.documentationStatus,
      price: parsed.data.price,
      sizeAcres: parsed.data.sizeAcres,
      sizeSqm: parsed.data.sizeSqm,
      plotDimensions: parsed.data.plotDimensions || undefined,
      address: parsed.data.address,
      lat: parsed.data.lat,
      lng: parsed.data.lng,
      nearbyLandmarks: landmarks,
      isFeatured: parsed.data.isFeatured === "on",
      locationId: parsed.data.locationId,
      agentId: parsed.data.agentId || undefined,
      publishedAt: new Date(),
      amenities: { connect: (parsed.data.amenityIds ?? []).map((id) => ({ id })) },
      images: { create: imageUrls.map((url, index) => ({ url, alt: parsed.data.title, sortOrder: index, isCover: index === 0 })) },
      polygonPoints: { create: polygonPoints.map((point, index) => ({ sequence: index, lat: point.lat, lng: point.lng })) }
    }
  });

  revalidatePath("/dashboard/admin/lands");
  redirect("/dashboard/admin/lands");
}

export async function updateLand(id: string, _prevState: AdminFormState, formData: FormData): Promise<AdminFormState> {
  await requireRole("ADMIN");
  const parsed = parseLandForm(formData);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const existing = await prisma.land.findUnique({ where: { slug: parsed.data.slug } });
  if (existing && existing.id !== id) {
    return { fieldErrors: { slug: ["A land parcel with this slug already exists."] } };
  }

  const landmarks = (parsed.data.nearbyLandmarks ?? "").split(",").map((l) => l.trim()).filter(Boolean);
  const polygonPoints = parsePolygonPointsText(parsed.data.polygonPoints);

  await prisma.$transaction([
    prisma.polygonPoint.deleteMany({ where: { landId: id } }),
    prisma.land.update({
      where: { id },
      data: {
        title: parsed.data.title,
        slug: parsed.data.slug,
        description: parsed.data.description,
        zoningType: parsed.data.zoningType,
        status: parsed.data.status,
        documentationStatus: parsed.data.documentationStatus,
        price: parsed.data.price,
        sizeAcres: parsed.data.sizeAcres,
        sizeSqm: parsed.data.sizeSqm,
        plotDimensions: parsed.data.plotDimensions || null,
        address: parsed.data.address,
        lat: parsed.data.lat,
        lng: parsed.data.lng,
        nearbyLandmarks: landmarks,
        isFeatured: parsed.data.isFeatured === "on",
        locationId: parsed.data.locationId,
        agentId: parsed.data.agentId || null,
        amenities: { set: (parsed.data.amenityIds ?? []).map((amenityId) => ({ id: amenityId })) },
        polygonPoints: { create: polygonPoints.map((point, index) => ({ sequence: index, lat: point.lat, lng: point.lng })) }
      }
    })
  ]);

  revalidatePath("/dashboard/admin/lands");
  revalidatePath(`/lands/${parsed.data.slug}`);
  redirect("/dashboard/admin/lands");
}

export async function deleteLand(id: string) {
  await requireRole("ADMIN");
  await prisma.land.delete({ where: { id } });
  revalidatePath("/dashboard/admin/lands");
}
