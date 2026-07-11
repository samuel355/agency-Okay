import type { BadgeProps } from "@/components/ui/Badge";

export const STATUS_LABELS: Record<string, string> = {
  AVAILABLE: "Available",
  RESERVED: "Reserved",
  UNDER_OFFER: "Under Offer",
  SOLD: "Sold",
  OFF_MARKET: "Off Market",
  ARCHIVED: "Archived"
};

export const STATUS_TONES: Record<string, BadgeProps["tone"]> = {
  AVAILABLE: "success",
  RESERVED: "warning",
  UNDER_OFFER: "brand",
  SOLD: "danger",
  OFF_MARKET: "neutral",
  ARCHIVED: "neutral"
};

export const PROPERTY_TYPE_LABELS: Record<string, string> = {
  DETACHED_HOUSE: "Detached House",
  SEMI_DETACHED_HOUSE: "Semi-Detached House",
  TOWNHOUSE: "Townhouse",
  APARTMENT: "Apartment",
  VILLA: "Villa",
  PENTHOUSE: "Penthouse",
  OFFICE: "Office",
  RETAIL: "Retail Space",
  WAREHOUSE: "Warehouse",
  COMMERCIAL_BUILDING: "Commercial Building"
};

export const ZONING_LABELS: Record<string, string> = {
  RESIDENTIAL: "Residential",
  COMMERCIAL: "Commercial",
  AGRICULTURAL: "Agricultural",
  INDUSTRIAL: "Industrial",
  MIXED_USE: "Mixed Use",
  INSTITUTIONAL: "Institutional"
};

export const DOCUMENTATION_LABELS: Record<string, string> = {
  REGISTERED_TITLE: "Registered Title",
  INDENTURE: "Indenture",
  LEASEHOLD: "Leasehold",
  FAMILY_LAND: "Family Land",
  PENDING_REGISTRATION: "Pending Registration",
  LITIGATION_FREE: "Litigation Free"
};

export const LISTING_TYPE_LABELS: Record<string, string> = {
  SALE: "For Sale",
  RENT: "For Rent",
  LEASE: "For Lease"
};

export const FURNISHING_LABELS: Record<string, string> = {
  FURNISHED: "Furnished",
  SEMI_FURNISHED: "Semi-Furnished",
  UNFURNISHED: "Unfurnished"
};
