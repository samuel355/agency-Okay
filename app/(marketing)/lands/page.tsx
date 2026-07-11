import type { Metadata } from "next";
import { MapPinned } from "lucide-react";
import { getLands, getAllLandMarkers } from "@/lib/data/lands";
import { getLocations } from "@/lib/data/locations";
import { getOptionalSession } from "@/lib/auth/guards";
import { getFavoriteIds } from "@/lib/actions/favorites";
import { landFiltersSchema } from "@/lib/validation/listing-filters";
import { ZONING_LABELS, DOCUMENTATION_LABELS } from "@/constants/listings";
import { Container, Section } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ListingFilters, type FilterField } from "@/components/listings/ListingFilters";
import { ListingToolbar } from "@/components/listings/ListingToolbar";
import { Pagination } from "@/components/listings/Pagination";
import { LandCard } from "@/components/listings/LandCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { ListingsMapView } from "@/components/maps/ListingsMapView";

export const metadata: Metadata = {
  title: "Land & Plots for Sale",
  description: "Browse verified residential, commercial, agricultural, and industrial land parcels for sale across Ghana.",
  alternates: { canonical: "/lands" }
};

export default async function LandsPage({
  searchParams
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const rawParams = await searchParams;
  const filters = landFiltersSchema.parse(rawParams);
  const [session, { items, total, page, totalPages }, markers, locations] = await Promise.all([
    getOptionalSession(),
    getLands(filters),
    filters.view === "map" ? getAllLandMarkers(filters) : Promise.resolve([]),
    getLocations()
  ]);

  const favoriteIds = session ? await getFavoriteIds(session.sub) : { propertyIds: new Set<string>(), landIds: new Set<string>() };

  const fields: FilterField[] = [
    {
      name: "zoningType",
      label: "Zoning",
      type: "select",
      defaultValue: filters.zoningType,
      options: Object.entries(ZONING_LABELS).map(([value, label]) => ({ value, label }))
    },
    {
      name: "documentationStatus",
      label: "Documentation",
      type: "select",
      defaultValue: filters.documentationStatus,
      options: Object.entries(DOCUMENTATION_LABELS).map(([value, label]) => ({ value, label }))
    },
    {
      name: "location",
      label: "Location",
      type: "select",
      defaultValue: filters.location,
      options: locations.map((location) => ({ value: location.slug, label: `${location.name}, ${location.city}` }))
    }
  ];

  return (
    <>
      <section className="relative flex min-h-[38vh] items-end overflow-hidden pb-12 pt-32">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-brand-700 to-sky-500" />
        <Container className="relative z-10">
          <Eyebrow className="border border-sky-400/30 bg-white/10 text-sky-300">Land &amp; Plots</Eyebrow>
          <h1 className="flex items-center gap-3 font-serif text-3xl font-semibold text-white md:text-4xl">
            <MapPinned size={28} /> Verified Land Parcels Across Ghana
          </h1>
        </Container>
      </section>

      <Section className="!pt-10">
        <Container>
          <ListingFilters action="/lands" q={filters.q} fields={fields} minPrice={filters.minPrice ? String(filters.minPrice) : undefined} maxPrice={filters.maxPrice ? String(filters.maxPrice) : undefined} />

          <div className="mt-8">
            <ListingToolbar
              total={total}
              view={filters.view ?? "grid"}
              sort={filters.sort ?? "newest"}
              sortOptions={[
                { value: "newest", label: "Newest" },
                { value: "price_asc", label: "Price: Low to High" },
                { value: "price_desc", label: "Price: High to Low" },
                { value: "size_desc", label: "Largest First" }
              ]}
              searchParams={rawParams}
            />

            {items.length === 0 && filters.view !== "map" ? (
              <EmptyState
                title="No land parcels match your filters"
                description="Try widening your price range or removing a filter to see more results."
              />
            ) : filters.view === "map" ? (
              <div className="h-[640px] overflow-hidden rounded-3xl border border-ice-200">
                <ListingsMapView
                  markers={markers.map((m) => ({
                    id: m.id,
                    lat: m.lat,
                    lng: m.lng,
                    title: m.title,
                    price: Number(m.price),
                    href: `/lands/${m.slug}`,
                    coverImage: m.images[0]?.url
                  }))}
                />
              </div>
            ) : (
              <div className={filters.view === "list" ? "grid grid-cols-1 gap-5" : "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"}>
                {items.map((land) => (
                  <LandCard key={land.id} land={land} isFavorited={favoriteIds.landIds.has(land.id)} listPath="/lands" />
                ))}
              </div>
            )}

            <Pagination page={page} totalPages={totalPages} searchParams={rawParams} />
          </div>
        </Container>
      </Section>
    </>
  );
}
