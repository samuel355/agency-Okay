import { z } from "zod";

export const landFormSchema = z.object({
  title: z.string().trim().min(3, "Title is required").max(200),
  slug: z.string().trim().min(3, "Slug is required").max(200).regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers, and hyphens only"),
  description: z.string().trim().min(10, "Add a description"),
  zoningType: z.enum(["RESIDENTIAL", "COMMERCIAL", "AGRICULTURAL", "INDUSTRIAL", "MIXED_USE", "INSTITUTIONAL"]),
  status: z.enum(["AVAILABLE", "RESERVED", "UNDER_OFFER", "SOLD", "OFF_MARKET", "ARCHIVED"]),
  documentationStatus: z.enum(["REGISTERED_TITLE", "INDENTURE", "LEASEHOLD", "FAMILY_LAND", "PENDING_REGISTRATION", "LITIGATION_FREE"]),
  price: z.coerce.number().positive("Enter a valid price"),
  sizeAcres: z.coerce.number().positive().optional().or(z.nan().transform(() => undefined)),
  sizeSqm: z.coerce.number().positive().optional().or(z.nan().transform(() => undefined)),
  plotDimensions: z.string().trim().optional(),
  address: z.string().trim().min(3, "Address is required"),
  lat: z.coerce.number().min(-90).max(90),
  lng: z.coerce.number().min(-180).max(180),
  nearbyLandmarks: z.string().trim().optional(),
  isFeatured: z.union([z.literal("on"), z.literal("")]).optional(),
  locationId: z.string().trim().min(1, "Select a location"),
  agentId: z.string().trim().optional(),
  amenityIds: z.array(z.string()).optional(),
  imageUrls: z.string().trim().optional(),
  polygonPoints: z.string().trim().optional()
});

export type LandFormInput = z.infer<typeof landFormSchema>;

export function parsePolygonPointsText(text: string | undefined) {
  if (!text) return [];
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [lat, lng] = line.split(",").map((v) => Number(v.trim()));
      return { lat, lng };
    })
    .filter((point) => Number.isFinite(point.lat) && Number.isFinite(point.lng));
}
