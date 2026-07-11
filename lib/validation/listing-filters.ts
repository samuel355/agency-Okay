import { z } from "zod";

const coerceNumber = () => z.coerce.number().finite().optional();

export const propertyFiltersSchema = z.object({
  q: z.string().trim().optional(),
  location: z.string().trim().optional(),
  listingType: z.enum(["SALE", "RENT", "LEASE"]).optional(),
  propertyType: z.string().trim().optional(),
  status: z.string().trim().optional(),
  minPrice: coerceNumber(),
  maxPrice: coerceNumber(),
  minBedrooms: coerceNumber(),
  minBathrooms: coerceNumber(),
  amenities: z.string().trim().optional(),
  furnishingStatus: z.string().trim().optional(),
  sort: z.enum(["newest", "price_asc", "price_desc"]).optional(),
  view: z.enum(["grid", "list", "map"]).optional(),
  page: z.coerce.number().int().positive().optional()
});

export type PropertyFilters = z.infer<typeof propertyFiltersSchema>;

export const landFiltersSchema = z.object({
  q: z.string().trim().optional(),
  location: z.string().trim().optional(),
  zoningType: z.string().trim().optional(),
  status: z.string().trim().optional(),
  documentationStatus: z.string().trim().optional(),
  minPrice: coerceNumber(),
  maxPrice: coerceNumber(),
  minSize: coerceNumber(),
  maxSize: coerceNumber(),
  amenities: z.string().trim().optional(),
  sort: z.enum(["newest", "price_asc", "price_desc", "size_desc"]).optional(),
  view: z.enum(["grid", "list", "map"]).optional(),
  page: z.coerce.number().int().positive().optional()
});

export type LandFilters = z.infer<typeof landFiltersSchema>;

export const PAGE_SIZE = 9;
