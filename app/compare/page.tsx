import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { X, Scale } from "lucide-react";
import { requireUser } from "@/lib/auth/guards";
import { prisma } from "@/lib/db/client";
import { Container, Section } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { ButtonLink } from "@/components/ui/Button";
import { formatGHS } from "@/lib/utils";
import { PROPERTY_TYPE_LABELS, ZONING_LABELS, STATUS_LABELS, DOCUMENTATION_LABELS } from "@/constants/listings";
import { RemoveComparisonButton } from "@/components/listings/RemoveComparisonButton";

export const metadata: Metadata = {
  title: "Compare Listings"
};

export default async function ComparePage() {
  const session = await requireUser();

  const items = await prisma.comparisonItem.findMany({
    where: { userId: session.sub },
    include: {
      property: { include: { location: true, images: { take: 1, orderBy: { sortOrder: "asc" } } } },
      land: { include: { location: true, images: { take: 1, orderBy: { sortOrder: "asc" } } } }
    },
    orderBy: { createdAt: "asc" }
  });

  const properties = items.filter((i) => i.property).map((i) => i.property!);
  const lands = items.filter((i) => i.land).map((i) => i.land!);

  return (
    <Section className="!pt-32">
      <Container>
        <div className="mb-8 flex items-center gap-3">
          <Scale size={26} className="text-brand-600" />
          <h1 className="font-serif text-3xl font-semibold text-navy-950">Compare Listings</h1>
        </div>

        {items.length === 0 ? (
          <EmptyState
            title="No listings in your comparison yet"
            description="Add up to 4 properties or land parcels to compare side by side."
            action={
              <div className="flex gap-3">
                <ButtonLink href="/properties" variant="secondary">Browse Properties</ButtonLink>
                <ButtonLink href="/lands">Browse Land</ButtonLink>
              </div>
            }
          />
        ) : (
          <div className="space-y-12">
            {properties.length > 0 ? (
              <div className="overflow-x-auto">
                <h2 className="mb-4 font-serif text-xl font-semibold text-navy-950">Properties</h2>
                <table className="w-full min-w-[720px] border-separate border-spacing-0 overflow-hidden rounded-2xl border border-ice-200 bg-white">
                  <thead>
                    <tr>
                      {properties.map((property) => (
                        <th key={property.id} className="border-b border-ice-200 p-4 text-left align-top">
                          <div className="relative mb-3 aspect-[4/3] w-full overflow-hidden rounded-xl">
                            {property.images[0] ? (
                              <Image src={property.images[0].url} alt={property.title} fill sizes="240px" className="object-cover" />
                            ) : null}
                          </div>
                          <Link href={`/properties/${property.slug}`} className="font-semibold text-navy-950 hover:text-brand-600">
                            {property.title}
                          </Link>
                          <div className="mt-2">
                            <RemoveComparisonButton itemId={items.find((i) => i.propertyId === property.id)!.id} />
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="text-sm text-slate-muted">
                    {[
                      { label: "Price", render: (p: typeof properties[number]) => formatGHS(Number(p.price)) },
                      { label: "Type", render: (p: typeof properties[number]) => PROPERTY_TYPE_LABELS[p.propertyType] },
                      { label: "Status", render: (p: typeof properties[number]) => STATUS_LABELS[p.status] },
                      { label: "Bedrooms", render: (p: typeof properties[number]) => p.bedrooms ?? "—" },
                      { label: "Bathrooms", render: (p: typeof properties[number]) => p.bathrooms ?? "—" },
                      { label: "Floor Area", render: (p: typeof properties[number]) => (p.floorAreaSqm ? `${p.floorAreaSqm} sqm` : "—") },
                      { label: "Location", render: (p: typeof properties[number]) => `${p.location.name}, ${p.location.city}` }
                    ].map((row) => (
                      <tr key={row.label}>
                        <td className="sticky left-0 hidden bg-ice-50 p-4 font-semibold text-navy-950 md:table-cell">{row.label}</td>
                        {properties.map((property) => (
                          <td key={property.id} className="border-t border-ice-100 p-4">
                            <span className="mb-1 block font-semibold text-navy-950 md:hidden">{row.label}</span>
                            {row.render(property)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}

            {lands.length > 0 ? (
              <div className="overflow-x-auto">
                <h2 className="mb-4 font-serif text-xl font-semibold text-navy-950">Land Parcels</h2>
                <table className="w-full min-w-[720px] border-separate border-spacing-0 overflow-hidden rounded-2xl border border-ice-200 bg-white">
                  <thead>
                    <tr>
                      {lands.map((land) => (
                        <th key={land.id} className="border-b border-ice-200 p-4 text-left align-top">
                          <div className="relative mb-3 aspect-[4/3] w-full overflow-hidden rounded-xl">
                            {land.images[0] ? (
                              <Image src={land.images[0].url} alt={land.title} fill sizes="240px" className="object-cover" />
                            ) : null}
                          </div>
                          <Link href={`/lands/${land.slug}`} className="font-semibold text-navy-950 hover:text-brand-600">
                            {land.title}
                          </Link>
                          <div className="mt-2">
                            <RemoveComparisonButton itemId={items.find((i) => i.landId === land.id)!.id} />
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="text-sm text-slate-muted">
                    {[
                      { label: "Price", render: (l: typeof lands[number]) => formatGHS(Number(l.price)) },
                      { label: "Zoning", render: (l: typeof lands[number]) => ZONING_LABELS[l.zoningType] },
                      { label: "Status", render: (l: typeof lands[number]) => STATUS_LABELS[l.status] },
                      { label: "Size", render: (l: typeof lands[number]) => (l.sizeAcres ? `${l.sizeAcres} acres` : "—") },
                      { label: "Documentation", render: (l: typeof lands[number]) => DOCUMENTATION_LABELS[l.documentationStatus] },
                      { label: "Location", render: (l: typeof lands[number]) => `${l.location.name}, ${l.location.city}` }
                    ].map((row) => (
                      <tr key={row.label}>
                        <td className="sticky left-0 hidden bg-ice-50 p-4 font-semibold text-navy-950 md:table-cell">{row.label}</td>
                        {lands.map((land) => (
                          <td key={land.id} className="border-t border-ice-100 p-4">
                            <span className="mb-1 block font-semibold text-navy-950 md:hidden">{row.label}</span>
                            {row.render(land)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
          </div>
        )}
      </Container>
    </Section>
  );
}
