"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { Loader2, Save } from "lucide-react";
import type { AdminFormState } from "@/lib/actions/admin/properties";
import { Input, Textarea, Select, Label, FieldError } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ZONING_LABELS, STATUS_LABELS, DOCUMENTATION_LABELS } from "@/constants/listings";
import { slugify } from "@/lib/utils";

interface LandFormProps {
  action: (prevState: AdminFormState, formData: FormData) => Promise<AdminFormState>;
  locations: { id: string; name: string; city: string }[];
  agents: { id: string; user: { name: string } }[];
  amenities: { id: string; name: string; category: string }[];
  defaultValues?: {
    title: string;
    slug: string;
    description: string;
    zoningType: string;
    status: string;
    documentationStatus: string;
    price: number;
    sizeAcres?: number | null;
    sizeSqm?: number | null;
    plotDimensions?: string | null;
    address: string;
    lat: number;
    lng: number;
    nearbyLandmarks: string[];
    isFeatured: boolean;
    locationId: string;
    agentId?: string | null;
    amenityIds: string[];
    polygonPoints?: string;
  };
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="animate-spin" size={17} /> : <Save size={17} />}
      {pending ? "Saving..." : "Save Land Parcel"}
    </Button>
  );
}

export function LandForm({ action, locations, agents, amenities, defaultValues }: LandFormProps) {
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
            <Input id="slug" name="slug" value={slug} onChange={(e) => { setSlug(e.target.value); setSlugTouched(true); }} invalid={Boolean(state.fieldErrors?.slug)} required />
            <FieldError>{state.fieldErrors?.slug?.[0]}</FieldError>
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" name="description" rows={4} defaultValue={defaultValues?.description} invalid={Boolean(state.fieldErrors?.description)} required />
            <FieldError>{state.fieldErrors?.description?.[0]}</FieldError>
          </div>
          <div>
            <Label htmlFor="zoningType">Zoning</Label>
            <Select id="zoningType" name="zoningType" defaultValue={defaultValues?.zoningType ?? "RESIDENTIAL"}>
              {Object.entries(ZONING_LABELS).map(([value, label]) => (<option key={value} value={value}>{label}</option>))}
            </Select>
          </div>
          <div>
            <Label htmlFor="status">Status</Label>
            <Select id="status" name="status" defaultValue={defaultValues?.status ?? "AVAILABLE"}>
              {Object.entries(STATUS_LABELS).map(([value, label]) => (<option key={value} value={value}>{label}</option>))}
            </Select>
          </div>
          <div>
            <Label htmlFor="documentationStatus">Documentation Status</Label>
            <Select id="documentationStatus" name="documentationStatus" defaultValue={defaultValues?.documentationStatus ?? "REGISTERED_TITLE"}>
              {Object.entries(DOCUMENTATION_LABELS).map(([value, label]) => (<option key={value} value={value}>{label}</option>))}
            </Select>
          </div>
          <div>
            <Label htmlFor="price">Price (GH₵)</Label>
            <Input id="price" name="price" type="number" min={0} step="0.01" defaultValue={defaultValues?.price} invalid={Boolean(state.fieldErrors?.price)} required />
            <FieldError>{state.fieldErrors?.price?.[0]}</FieldError>
          </div>
          <div>
            <Label htmlFor="sizeAcres">Size (Acres)</Label>
            <Input id="sizeAcres" name="sizeAcres" type="number" min={0} step="0.01" defaultValue={defaultValues?.sizeAcres ?? ""} />
          </div>
          <div>
            <Label htmlFor="sizeSqm">Size (sqm)</Label>
            <Input id="sizeSqm" name="sizeSqm" type="number" min={0} defaultValue={defaultValues?.sizeSqm ?? ""} />
          </div>
          <div>
            <Label htmlFor="plotDimensions">Plot Dimensions</Label>
            <Input id="plotDimensions" name="plotDimensions" placeholder="100ft x 200ft" defaultValue={defaultValues?.plotDimensions ?? ""} />
          </div>
          <div className="flex items-center gap-2 pt-6">
            <input type="checkbox" id="isFeatured" name="isFeatured" defaultChecked={defaultValues?.isFeatured} className="h-4 w-4 rounded border-ice-200" />
            <Label htmlFor="isFeatured" className="mb-0">Feature on homepage</Label>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-ice-200 bg-white p-6">
        <h2 className="mb-4 font-semibold text-navy-950">Location</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label htmlFor="address">Address</Label>
            <Input id="address" name="address" defaultValue={defaultValues?.address} invalid={Boolean(state.fieldErrors?.address)} required />
            <FieldError>{state.fieldErrors?.address?.[0]}</FieldError>
          </div>
          <div>
            <Label htmlFor="locationId">Neighbourhood</Label>
            <Select id="locationId" name="locationId" defaultValue={defaultValues?.locationId ?? ""} invalid={Boolean(state.fieldErrors?.locationId)} required>
              <option value="">Select location</option>
              {locations.map((location) => (<option key={location.id} value={location.id}>{location.name}, {location.city}</option>))}
            </Select>
            <FieldError>{state.fieldErrors?.locationId?.[0]}</FieldError>
          </div>
          <div>
            <Label htmlFor="agentId">Assigned Agent</Label>
            <Select id="agentId" name="agentId" defaultValue={defaultValues?.agentId ?? ""}>
              <option value="">Unassigned</option>
              {agents.map((agent) => (<option key={agent.id} value={agent.id}>{agent.user.name}</option>))}
            </Select>
          </div>
          <div>
            <Label htmlFor="lat">Latitude (parcel centroid)</Label>
            <Input id="lat" name="lat" type="number" step="any" defaultValue={defaultValues?.lat} invalid={Boolean(state.fieldErrors?.lat)} required />
            <FieldError>{state.fieldErrors?.lat?.[0]}</FieldError>
          </div>
          <div>
            <Label htmlFor="lng">Longitude (parcel centroid)</Label>
            <Input id="lng" name="lng" type="number" step="any" defaultValue={defaultValues?.lng} invalid={Boolean(state.fieldErrors?.lng)} required />
            <FieldError>{state.fieldErrors?.lng?.[0]}</FieldError>
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="nearbyLandmarks">Nearby Landmarks (comma-separated)</Label>
            <Input id="nearbyLandmarks" name="nearbyLandmarks" defaultValue={defaultValues?.nearbyLandmarks?.join(", ")} />
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-ice-200 bg-white p-6">
        <h2 className="mb-2 font-semibold text-navy-950">Plot Boundary Coordinates</h2>
        <p className="mb-4 text-sm text-slate-muted">
          Enter one boundary point per line as <code className="rounded bg-ice-100 px-1.5 py-0.5">latitude, longitude</code>, in order around
          the perimeter. At least 3 points are required to render a polygon on the public listing map.
        </p>
        <Textarea
          id="polygonPoints"
          name="polygonPoints"
          rows={6}
          placeholder={"5.6555, -0.1425\n5.6558, -0.1415\n5.6548, -0.1410\n5.6545, -0.1420"}
          defaultValue={defaultValues?.polygonPoints}
        />
      </section>

      <section className="rounded-2xl border border-ice-200 bg-white p-6">
        <h2 className="mb-4 font-semibold text-navy-950">Media</h2>
        <Label htmlFor="imageUrls">Image URLs (one per line — first is the cover image)</Label>
        <Textarea id="imageUrls" name="imageUrls" rows={4} placeholder="https://images.unsplash.com/..." />
      </section>

      <section className="rounded-2xl border border-ice-200 bg-white p-6">
        <h2 className="mb-4 font-semibold text-navy-950">Site Features</h2>
        <div className="space-y-4">
          {Object.entries(amenitiesByCategory).map(([category, list]) => (
            <div key={category}>
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-muted">{category}</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {list.map((amenity) => (
                  <label key={amenity.id} className="flex items-center gap-2 text-sm text-navy-950">
                    <input type="checkbox" name="amenityIds" value={amenity.id} defaultChecked={defaultValues?.amenityIds.includes(amenity.id)} className="h-4 w-4 rounded border-ice-200" />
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
