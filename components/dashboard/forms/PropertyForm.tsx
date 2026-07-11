"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Loader2, Save } from "lucide-react";
import type { AdminFormState } from "@/lib/actions/admin/properties";
import { Input, Textarea, Select, Label, FieldError } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { PROPERTY_TYPE_LABELS, LISTING_TYPE_LABELS, STATUS_LABELS, FURNISHING_LABELS } from "@/constants/listings";
import { slugify } from "@/lib/utils";
import { useState } from "react";

interface PropertyFormProps {
  action: (prevState: AdminFormState, formData: FormData) => Promise<AdminFormState>;
  locations: { id: string; name: string; city: string }[];
  agents: { id: string; user: { name: string } }[];
  amenities: { id: string; name: string; category: string }[];
  defaultValues?: {
    title: string;
    slug: string;
    description: string;
    listingType: string;
    propertyType: string;
    status: string;
    price: number;
    bedrooms?: number | null;
    bathrooms?: number | null;
    parkingSpaces?: number | null;
    floorAreaSqm?: number | null;
    landSizeSqm?: number | null;
    yearBuilt?: number | null;
    furnishingStatus?: string | null;
    floorPlanUrl?: string | null;
    videoUrl?: string | null;
    virtualTourUrl?: string | null;
    address: string;
    lat: number;
    lng: number;
    nearbyLandmarks: string[];
    isFeatured: boolean;
    locationId: string;
    agentId?: string | null;
    amenityIds: string[];
  };
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="animate-spin" size={17} /> : <Save size={17} />}
      {pending ? "Saving..." : "Save Property"}
    </Button>
  );
}

export function PropertyForm({ action, locations, agents, amenities, defaultValues }: PropertyFormProps) {
  const [state, formAction] = useActionState(action, {} as AdminFormState);
  const [slug, setSlug] = useState(defaultValues?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(defaultValues?.slug));

  const amenitiesByCategory = amenities.reduce<Record<string, typeof amenities>>((acc, amenity) => {
    acc[amenity.category] = acc[amenity.category] ?? [];
    acc[amenity.category].push(amenity);
    return acc;
  }, {});

  return (
    <form action={formAction} className="space-y-8" noValidate>
      {state.error ? <p className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{state.error}</p> : null}

      <section className="rounded-2xl border border-ice-200 bg-white p-6">
        <h2 className="mb-4 font-semibold text-navy-950">Basic Information</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              name="title"
              defaultValue={defaultValues?.title}
              onChange={(e) => {
                if (!slugTouched) setSlug(slugify(e.target.value));
              }}
              invalid={Boolean(state.fieldErrors?.title)}
              required
            />
            <FieldError>{state.fieldErrors?.title?.[0]}</FieldError>
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="slug">URL Slug</Label>
            <Input
              id="slug"
              name="slug"
              value={slug}
              onChange={(e) => {
                setSlug(e.target.value);
                setSlugTouched(true);
              }}
              invalid={Boolean(state.fieldErrors?.slug)}
              required
            />
            <FieldError>{state.fieldErrors?.slug?.[0]}</FieldError>
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" name="description" rows={4} defaultValue={defaultValues?.description} invalid={Boolean(state.fieldErrors?.description)} required />
            <FieldError>{state.fieldErrors?.description?.[0]}</FieldError>
          </div>
          <div>
            <Label htmlFor="listingType">Listing Type</Label>
            <Select id="listingType" name="listingType" defaultValue={defaultValues?.listingType ?? "SALE"}>
              {Object.entries(LISTING_TYPE_LABELS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="propertyType">Property Type</Label>
            <Select id="propertyType" name="propertyType" defaultValue={defaultValues?.propertyType ?? "DETACHED_HOUSE"}>
              {Object.entries(PROPERTY_TYPE_LABELS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="status">Status</Label>
            <Select id="status" name="status" defaultValue={defaultValues?.status ?? "AVAILABLE"}>
              {Object.entries(STATUS_LABELS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="price">Price (GH₵)</Label>
            <Input id="price" name="price" type="number" min={0} step="0.01" defaultValue={defaultValues?.price} invalid={Boolean(state.fieldErrors?.price)} required />
            <FieldError>{state.fieldErrors?.price?.[0]}</FieldError>
          </div>
          <div className="flex items-center gap-2 pt-6">
            <input type="checkbox" id="isFeatured" name="isFeatured" defaultChecked={defaultValues?.isFeatured} className="h-4 w-4 rounded border-ice-200" />
            <Label htmlFor="isFeatured" className="mb-0">Feature on homepage</Label>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-ice-200 bg-white p-6">
        <h2 className="mb-4 font-semibold text-navy-950">Specifications</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div>
            <Label htmlFor="bedrooms">Bedrooms</Label>
            <Input id="bedrooms" name="bedrooms" type="number" min={0} defaultValue={defaultValues?.bedrooms ?? ""} />
          </div>
          <div>
            <Label htmlFor="bathrooms">Bathrooms</Label>
            <Input id="bathrooms" name="bathrooms" type="number" min={0} defaultValue={defaultValues?.bathrooms ?? ""} />
          </div>
          <div>
            <Label htmlFor="parkingSpaces">Parking</Label>
            <Input id="parkingSpaces" name="parkingSpaces" type="number" min={0} defaultValue={defaultValues?.parkingSpaces ?? ""} />
          </div>
          <div>
            <Label htmlFor="floorAreaSqm">Floor Area (sqm)</Label>
            <Input id="floorAreaSqm" name="floorAreaSqm" type="number" min={0} defaultValue={defaultValues?.floorAreaSqm ?? ""} />
          </div>
          <div>
            <Label htmlFor="landSizeSqm">Land Size (sqm)</Label>
            <Input id="landSizeSqm" name="landSizeSqm" type="number" min={0} defaultValue={defaultValues?.landSizeSqm ?? ""} />
          </div>
          <div>
            <Label htmlFor="yearBuilt">Year Built</Label>
            <Input id="yearBuilt" name="yearBuilt" type="number" min={1900} max={2100} defaultValue={defaultValues?.yearBuilt ?? ""} />
          </div>
          <div>
            <Label htmlFor="furnishingStatus">Furnishing</Label>
            <Select id="furnishingStatus" name="furnishingStatus" defaultValue={defaultValues?.furnishingStatus ?? ""}>
              <option value="">Not specified</option>
              {Object.entries(FURNISHING_LABELS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </Select>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-ice-200 bg-white p-6">
        <h2 className="mb-4 font-semibold text-navy-950">Location</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label htmlFor="address">Street Address</Label>
            <Input id="address" name="address" defaultValue={defaultValues?.address} invalid={Boolean(state.fieldErrors?.address)} required />
            <FieldError>{state.fieldErrors?.address?.[0]}</FieldError>
          </div>
          <div>
            <Label htmlFor="locationId">Neighbourhood</Label>
            <Select id="locationId" name="locationId" defaultValue={defaultValues?.locationId ?? ""} invalid={Boolean(state.fieldErrors?.locationId)} required>
              <option value="">Select location</option>
              {locations.map((location) => (
                <option key={location.id} value={location.id}>{location.name}, {location.city}</option>
              ))}
            </Select>
            <FieldError>{state.fieldErrors?.locationId?.[0]}</FieldError>
          </div>
          <div>
            <Label htmlFor="agentId">Assigned Agent</Label>
            <Select id="agentId" name="agentId" defaultValue={defaultValues?.agentId ?? ""}>
              <option value="">Unassigned</option>
              {agents.map((agent) => (
                <option key={agent.id} value={agent.id}>{agent.user.name}</option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="lat">Latitude</Label>
            <Input id="lat" name="lat" type="number" step="any" defaultValue={defaultValues?.lat} invalid={Boolean(state.fieldErrors?.lat)} required />
            <FieldError>{state.fieldErrors?.lat?.[0]}</FieldError>
          </div>
          <div>
            <Label htmlFor="lng">Longitude</Label>
            <Input id="lng" name="lng" type="number" step="any" defaultValue={defaultValues?.lng} invalid={Boolean(state.fieldErrors?.lng)} required />
            <FieldError>{state.fieldErrors?.lng?.[0]}</FieldError>
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="nearbyLandmarks">Nearby Landmarks (comma-separated)</Label>
            <Input id="nearbyLandmarks" name="nearbyLandmarks" defaultValue={defaultValues?.nearbyLandmarks?.join(", ")} placeholder="A&C Mall, International School" />
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-ice-200 bg-white p-6">
        <h2 className="mb-4 font-semibold text-navy-950">Media</h2>
        <div className="grid grid-cols-1 gap-4">
          <div>
            <Label htmlFor="imageUrls">Image URLs (one per line — first is the cover image)</Label>
            <Textarea id="imageUrls" name="imageUrls" rows={4} placeholder="https://images.unsplash.com/..." />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <Label htmlFor="videoUrl">Video URL</Label>
              <Input id="videoUrl" name="videoUrl" defaultValue={defaultValues?.videoUrl ?? ""} />
            </div>
            <div>
              <Label htmlFor="virtualTourUrl">Virtual Tour URL</Label>
              <Input id="virtualTourUrl" name="virtualTourUrl" defaultValue={defaultValues?.virtualTourUrl ?? ""} />
            </div>
            <div>
              <Label htmlFor="floorPlanUrl">Floor Plan URL</Label>
              <Input id="floorPlanUrl" name="floorPlanUrl" defaultValue={defaultValues?.floorPlanUrl ?? ""} />
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-ice-200 bg-white p-6">
        <h2 className="mb-4 font-semibold text-navy-950">Amenities</h2>
        <div className="space-y-4">
          {Object.entries(amenitiesByCategory).map(([category, list]) => (
            <div key={category}>
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-muted">{category}</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {list.map((amenity) => (
                  <label key={amenity.id} className="flex items-center gap-2 text-sm text-navy-950">
                    <input
                      type="checkbox"
                      name="amenityIds"
                      value={amenity.id}
                      defaultChecked={defaultValues?.amenityIds.includes(amenity.id)}
                      className="h-4 w-4 rounded border-ice-200"
                    />
                    {amenity.name}
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <SubmitButton />
    </form>
  );
}
