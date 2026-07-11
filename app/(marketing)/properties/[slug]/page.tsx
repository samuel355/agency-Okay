import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  BedDouble,
  Bath,
  Car,
  Ruler,
  Calendar,
  Sofa,
  MapPin,
  Phone,
  Mail,
  Video,
  FileText,
  CheckCircle2
} from "lucide-react";
import { getPropertyBySlug, getPropertySlugs, getRelatedProperties } from "@/lib/data/properties";
import { getOptionalSession } from "@/lib/auth/guards";
import { getFavoriteIds } from "@/lib/actions/favorites";
import { getComparisonIds } from "@/lib/actions/comparisons";
import {
  STATUS_LABELS,
  STATUS_TONES,
  LISTING_TYPE_LABELS,
  PROPERTY_TYPE_LABELS,
  FURNISHING_LABELS
} from "@/constants/listings";
import { formatGHS } from "@/lib/utils";
import { Container, Section } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ImageGallery } from "@/components/listings/ImageGallery";
import { FavoriteButton } from "@/components/listings/FavoriteButton";
import { CompareButton } from "@/components/listings/CompareButton";
import { ShareButton } from "@/components/listings/ShareButton";
import { PropertyCard } from "@/components/listings/PropertyCard";
import { SingleLocationMap } from "@/components/maps/SingleLocationMap";
import { ListingEnquiryForm } from "@/components/forms/ListingEnquiryForm";

export async function generateStaticParams() {
  const slugs = await getPropertySlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) return {};
  return {
    title: property.title,
    description: property.description.slice(0, 155),
    alternates: { canonical: `/properties/${property.slug}` },
    openGraph: { images: property.images.slice(0, 1).map((img) => img.url) }
  };
}

export default async function PropertyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) notFound();

  const [session, related] = await Promise.all([getOptionalSession(), getRelatedProperties(property.locationId, property.id)]);

  const [favoriteIds, comparisonIds] = await Promise.all([
    session ? getFavoriteIds(session.sub) : Promise.resolve({ propertyIds: new Set<string>(), landIds: new Set<string>() }),
    session ? getComparisonIds(session.sub) : Promise.resolve({ propertyIds: new Set<string>(), landIds: new Set<string>() })
  ]);

  const isUnavailable = ["SOLD", "OFF_MARKET", "ARCHIVED"].includes(property.status);
  const path = `/properties/${property.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.title,
    description: property.description,
    url: `https://luxeestate.africa${path}`,
    image: property.images.map((img) => img.url),
    address: { "@type": "PostalAddress", streetAddress: property.address, addressLocality: property.location.city, addressCountry: "GH" },
    offers: { "@type": "Offer", price: property.price.toString(), priceCurrency: "GHS" }
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Section className="!pt-32">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-muted">
            <Link href="/properties" className="hover:text-brand-600">Properties</Link>
            <span>/</span>
            <Link href={`/properties?location=${property.location.slug}`} className="hover:text-brand-600">{property.location.name}</Link>
            <span>/</span>
            <span className="text-navy-950">{property.title}</span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_380px]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="dark">{LISTING_TYPE_LABELS[property.listingType]}</Badge>
                <Badge tone={STATUS_TONES[property.status]}>{STATUS_LABELS[property.status]}</Badge>
                <Badge tone="neutral">{PROPERTY_TYPE_LABELS[property.propertyType]}</Badge>
              </div>
              <h1 className="mt-3 font-serif text-3xl font-semibold text-navy-950 md:text-4xl">{property.title}</h1>
              <p className="mt-2 flex items-center gap-1.5 text-slate-muted">
                <MapPin size={16} /> {property.address}, {property.location.name}, {property.location.city}
              </p>

              <div className="mt-6">
                <ImageGallery images={property.images} title={property.title} />
              </div>

              {isUnavailable ? (
                <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-medium text-amber-800">
                  This property is currently {STATUS_LABELS[property.status].toLowerCase()} and not accepting new offers, but you can
                  still enquire about similar listings below.
                </div>
              ) : null}

              <div className="mt-8 grid grid-cols-2 gap-4 rounded-2xl border border-ice-200 bg-white p-6 sm:grid-cols-3">
                {property.bedrooms ? (
                  <div className="flex items-center gap-2.5">
                    <BedDouble size={20} className="text-brand-600" />
                    <div><p className="font-semibold text-navy-950">{property.bedrooms}</p><p className="text-xs text-slate-muted">Bedrooms</p></div>
                  </div>
                ) : null}
                {property.bathrooms ? (
                  <div className="flex items-center gap-2.5">
                    <Bath size={20} className="text-brand-600" />
                    <div><p className="font-semibold text-navy-950">{property.bathrooms}</p><p className="text-xs text-slate-muted">Bathrooms</p></div>
                  </div>
                ) : null}
                {property.parkingSpaces ? (
                  <div className="flex items-center gap-2.5">
                    <Car size={20} className="text-brand-600" />
                    <div><p className="font-semibold text-navy-950">{property.parkingSpaces}</p><p className="text-xs text-slate-muted">Parking</p></div>
                  </div>
                ) : null}
                {property.floorAreaSqm ? (
                  <div className="flex items-center gap-2.5">
                    <Ruler size={20} className="text-brand-600" />
                    <div><p className="font-semibold text-navy-950">{property.floorAreaSqm} sqm</p><p className="text-xs text-slate-muted">Floor Area</p></div>
                  </div>
                ) : null}
                {property.yearBuilt ? (
                  <div className="flex items-center gap-2.5">
                    <Calendar size={20} className="text-brand-600" />
                    <div><p className="font-semibold text-navy-950">{property.yearBuilt}</p><p className="text-xs text-slate-muted">Year Built</p></div>
                  </div>
                ) : null}
                {property.furnishingStatus ? (
                  <div className="flex items-center gap-2.5">
                    <Sofa size={20} className="text-brand-600" />
                    <div><p className="font-semibold text-navy-950">{FURNISHING_LABELS[property.furnishingStatus]}</p><p className="text-xs text-slate-muted">Furnishing</p></div>
                  </div>
                ) : null}
              </div>

              <h2 className="mt-8 font-serif text-xl font-semibold text-navy-950">Description</h2>
              <p className="mt-3 leading-relaxed text-slate-muted">{property.description}</p>

              {property.amenities.length > 0 ? (
                <>
                  <h2 className="mt-8 font-serif text-xl font-semibold text-navy-950">Amenities</h2>
                  <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {property.amenities.map((amenity) => (
                      <span key={amenity.id} className="flex items-center gap-2 rounded-xl bg-ice-50 px-3 py-2.5 text-sm text-navy-950">
                        <CheckCircle2 size={15} className="shrink-0 text-brand-600" /> {amenity.name}
                      </span>
                    ))}
                  </div>
                </>
              ) : null}

              {property.nearbyLandmarks.length > 0 ? (
                <>
                  <h2 className="mt-8 font-serif text-xl font-semibold text-navy-950">Nearby Landmarks</h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {property.nearbyLandmarks.map((landmark) => (
                      <span key={landmark} className="rounded-full bg-ice-100 px-3 py-1.5 text-xs font-semibold text-brand-700">
                        {landmark}
                      </span>
                    ))}
                  </div>
                </>
              ) : null}

              {(property.videoUrl || property.virtualTourUrl || property.floorPlanUrl) ? (
                <div className="mt-8 flex flex-wrap gap-3">
                  {property.videoUrl ? (
                    <a href={property.videoUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-xl border border-ice-200 px-4 py-2.5 text-sm font-semibold text-navy-950 hover:bg-ice-50">
                      <Video size={16} /> Watch Video
                    </a>
                  ) : null}
                  {property.virtualTourUrl ? (
                    <a href={property.virtualTourUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-xl border border-ice-200 px-4 py-2.5 text-sm font-semibold text-navy-950 hover:bg-ice-50">
                      <Video size={16} /> Virtual Tour
                    </a>
                  ) : null}
                  {property.floorPlanUrl ? (
                    <a href={property.floorPlanUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-xl border border-ice-200 px-4 py-2.5 text-sm font-semibold text-navy-950 hover:bg-ice-50">
                      <FileText size={16} /> Floor Plan
                    </a>
                  ) : null}
                </div>
              ) : null}

              <h2 className="mt-8 font-serif text-xl font-semibold text-navy-950">Location</h2>
              <div className="mt-3 h-80 overflow-hidden rounded-2xl border border-ice-200">
                <SingleLocationMap lat={property.lat} lng={property.lng} label={property.title} />
              </div>
            </div>

            <aside className="h-fit space-y-6">
              <div className="rounded-3xl border border-ice-200 bg-white p-6">
                <p className="text-2xl font-bold text-brand-600">
                  {formatGHS(Number(property.price))}
                  {property.listingType !== "SALE" ? <span className="text-base font-medium text-slate-muted">/mo</span> : null}
                </p>
                <div className="mt-4 flex gap-2">
                  <FavoriteButton propertyId={property.id} initialFavorited={favoriteIds.propertyIds.has(property.id)} path={path} variant="full" />
                  <CompareButton propertyId={property.id} initialComparing={comparisonIds.propertyIds.has(property.id)} path={path} />
                  <ShareButton title={property.title} />
                </div>

                {property.agent ? (
                  <div className="mt-6 border-t border-ice-100 pt-6">
                    <p className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-muted">Listing Agent</p>
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-sky-500 text-sm font-bold text-white">
                        {property.agent.user.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                      </div>
                      <div>
                        <p className="font-semibold text-navy-950">{property.agent.user.name}</p>
                        <p className="text-xs text-slate-muted">{property.agent.title}</p>
                      </div>
                    </div>
                    <div className="mt-3 space-y-2">
                      {property.agent.user.phone ? (
                        <a href={`tel:${property.agent.user.phone}`} className="flex items-center gap-2 text-sm font-medium text-navy-950 hover:text-brand-600">
                          <Phone size={15} /> {property.agent.user.phone}
                        </a>
                      ) : null}
                      <a href={`mailto:${property.agent.user.email}`} className="flex items-center gap-2 text-sm font-medium text-navy-950 hover:text-brand-600">
                        <Mail size={15} /> {property.agent.user.email}
                      </a>
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="rounded-3xl border border-ice-200 bg-white p-6">
                <h2 className="font-serif text-lg font-semibold text-navy-950">Enquire about this property</h2>
                <p className="mt-1 mb-4 text-sm text-slate-muted">We&apos;ll connect you with the listing agent directly.</p>
                <ListingEnquiryForm
                  propertyId={property.id}
                  agentId={property.agentId}
                  defaultSubject={`I'm interested in ${property.title}`}
                />
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      {related.length > 0 ? (
        <Section className="bg-ice-50/60">
          <Container>
            <h2 className="mb-6 font-serif text-2xl font-semibold text-navy-950">Similar Properties Nearby</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <PropertyCard key={item.id} property={item} />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
