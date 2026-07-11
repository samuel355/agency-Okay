import { z } from "zod";

export const propertyFormSchema = z.object({
  title: z.string().trim().min(3, "Title is required").max(200),
  slug: z.string().trim().min(3, "Slug is required").max(200).regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers, and hyphens only"),
  description: z.string().trim().min(10, "Add a description"),
  listingType: z.enum(["SALE", "RENT", "LEASE"]),
  propertyType: z.enum([
    "DETACHED_HOUSE",
    "SEMI_DETACHED_HOUSE",
    "TOWNHOUSE",
    "APARTMENT",
    "VILLA",
    "PENTHOUSE",
    "OFFICE",
    "RETAIL",
    "WAREHOUSE",
    "COMMERCIAL_BUILDING"
  ]),
  status: z.enum(["AVAILABLE", "RESERVED", "UNDER_OFFER", "SOLD", "OFF_MARKET", "ARCHIVED"]),
  price: z.coerce.number().positive("Enter a valid price"),
  bedrooms: z.coerce.number().int().nonnegative().optional().or(z.nan().transform(() => undefined)),
  bathrooms: z.coerce.number().int().nonnegative().optional().or(z.nan().transform(() => undefined)),
  parkingSpaces: z.coerce.number().int().nonnegative().optional().or(z.nan().transform(() => undefined)),
  floorAreaSqm: z.coerce.number().positive().optional().or(z.nan().transform(() => undefined)),
  landSizeSqm: z.coerce.number().positive().optional().or(z.nan().transform(() => undefined)),
  yearBuilt: z.coerce.number().int().min(1900).max(2100).optional().or(z.nan().transform(() => undefined)),
  furnishingStatus: z.enum(["FURNISHED", "SEMI_FURNISHED", "UNFURNISHED", ""]).optional(),
  floorPlanUrl: z.string().trim().url().optional().or(z.literal("")),
  videoUrl: z.string().trim().url().optional().or(z.literal("")),
  virtualTourUrl: z.string().trim().url().optional().or(z.literal("")),
  address: z.string().trim().min(3, "Address is required"),
  lat: z.coerce.number().min(-90).max(90),
  lng: z.coerce.number().min(-180).max(180),
  nearbyLandmarks: z.string().trim().optional(),
  isFeatured: z.union([z.literal("on"), z.literal("")]).optional(),
  locationId: z.string().trim().min(1, "Select a location"),
  agentId: z.string().trim().optional(),
  amenityIds: z.array(z.string()).optional(),
  imageUrls: z.string().trim().optional()
});

export type PropertyFormInput = z.infer<typeof propertyFormSchema>;
