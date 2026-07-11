import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Ruler, MapPin, Phone, Mail, FileCheck2, CheckCircle2, Compass } from "lucide-react";
import { getLandBySlug, getLandSlugs, getRelatedLands } from "@/lib/data/lands";
import { getOptionalSession } from "@/lib/auth/guards";
import { getFavoriteIds } from "@/lib/actions/favorites";
import { getComparisonIds } from "@/lib/actions/comparisons";
import { STATUS_LABELS, STATUS_TONES, ZONING_LABELS, DOCUMENTATION_LABELS } from "@/constants/listings";
import { formatGHS } from "@/lib/utils";
import { calculatePolygonAreaSqm, sqmToAcres } from "@/lib/geo";
import { Container, Section } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ImageGallery } from "@/components/listings/ImageGallery";
import { FavoriteButton } from "@/components/listings/FavoriteButton";
import { CompareButton } from "@/components/listings/CompareButton";
import { ShareButton } from "@/components/listings/ShareButton";
import { LandCard } from "@/components/listings/LandCard";
import { LandPolygonMap } from "@/components/maps/LandPolygonMap";
import { ListingEnquiryForm } from "@/components/forms/ListingEnquiryForm";

export async function generateStaticParams() {
  const slugs = await getLandSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const land = await getLandBySlug(slug);
  if (!land) return {};
  return {
    title: land.title,
    description: land.description.slice(0, 155),
    alternates: { canonical: `/lands/${land.slug}` },
    openGraph: { images: land.images.slice(0, 1).map((img) => img.url) }
  };
}

export default async function LandDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const land = await getLandBySlug(slug);
  if (!land) notFound();

  const [session, related] = await Promise.all([getOptionalSession(), getRelatedLands(land.locationId, land.id)]);
  const [favoriteIds, comparisonIds] = await Promise.all([
    session ? getFavoriteIds(session.sub) : Promise.resolve({ propertyIds: new Set<string>(), landIds: new Set<string>() }),
    session ? getComparisonIds(session.sub) : Promise.resolve({ propertyIds: new Set<string>(), landIds: new Set<string>() })
  ]);

  const isUnavailable = ["SOLD", "OFF_MARKET", "ARCHIVED"].includes(land.status);
  const path = `/lands/${land.slug}`;
  const polygonPoints = land.polygonPoints.map((p) => ({ lat: p.lat, lng: p.lng }));
  const calculatedAreaSqm = polygonPoints.length >= 3 ? calculatePolygonAreaSqm(polygonPoints) : null;
  const calculatedAreaAcres = calculatedAreaSqm ? sqmToAcres(calculatedAreaSqm) : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: land.title,
    description: land.description,
    url: `https://luxeestate.africa${path}`,
    image: land.images.map((img) => img.url),
    address: { "@type": "PostalAddress", streetAddress: land.address, addressLocality: land.location.city, addressCountry: "GH" },
    offers: { "@type": "Offer", price: land.price.toString(), priceCurrency: "GHS" }
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Section className="!pt-32">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-muted">
            <Link href="/lands" className="hover:text-brand-600">Land &amp; Plots</Link>
            <span>/</span>
            <Link href={`/lands?location=${land.location.slug}`} className="hover:text-brand-600">{land.location.name}</Link>
            <span>/</span>
            <span className="text-navy-950">{land.title}</span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_380px]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="dark">{ZONING_LABELS[land.zoningType]}</Badge>
                <Badge tone={STATUS_TONES[land.status]}>{STATUS_LABELS[land.status]}</Badge>
                <Badge tone="neutral">
                  <FileCheck2 size={12} className="mr-1 inline" /> {DOCUMENTATION_LABELS[land.documentationStatus]}
                </Badge>
              </div>
              <h1 className="mt-3 font-serif text-3xl font-semibold text-navy-950 md:text-4xl">{land.title}</h1>
              <p className="mt-2 flex items-center gap-1.5 text-slate-muted">
                <MapPin size={16} /> {land.address}, {land.location.name}, {land.location.city}
              </p>

              <div className="mt-6">
                <ImageGallery images={land.images} title={land.title} />
              </div>

              {isUnavailable ? (
                <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-medium text-amber-800">
                  This parcel is currently {STATUS_LABELS[land.status].toLowerCase()}, but you can still enquire about similar land below.
                </div>
              ) : null}

              <div className="mt-8 grid grid-cols-2 gap-4 rounded-2xl border border-ice-200 bg-white p-6 sm:grid-cols-3">
                {land.sizeAcres ? (
                  <div className="flex items-center gap-2.5">
                    <Ruler size={20} className="text-brand-600" />
                    <div><p className="font-semibold text-navy-950">{land.sizeAcres} acres</p><p className="text-xs text-slate-muted">Registered Size</p></div>
                  </div>
                ) : null}
                {land.plotDimensions ? (
                  <div className="flex items-center gap-2.5">
                    <Compass size={20} className="text-brand-600" />
                    <div><p className="font-semibold text-navy-950">{land.plotDimensions}</p><p className="text-xs text-slate-muted">Plot Dimensions</p></div>
                  </div>
                ) : null}
                <div className="flex items-center gap-2.5">
                  <FileCheck2 size={20} className="text-brand-600" />
                  <div><p className="font-semibold text-navy-950">{DOCUMENTATION_LABELS[land.documentationStatus]}</p><p className="text-xs text-slate-muted">Documentation</p></div>
                </div>
              </div>

              <h2 className="mt-8 font-serif text-xl font-semibold text-navy-950">Description</h2>
              <p className="mt-3 leading-relaxed text-slate-muted">{land.description}</p>

              {land.amenities.length > 0 ? (
                <>
                  <h2 className="mt-8 font-serif text-xl font-semibold text-navy-950">Site Features</h2>
                  <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {land.amenities.map((amenity) => (
                      <span key={amenity.id} className="flex items-center gap-2 rounded-xl bg-ice-50 px-3 py-2.5 text-sm text-navy-950">
                        <CheckCircle2 size={15} className="shrink-0 text-brand-600" /> {amenity.name}
                      </span>
                    ))}
                  </div>
                </>
              ) : null}

              {land.nearbyLandmarks.length > 0 ? (
                <>
                  <h2 className="mt-8 font-serif text-xl font-semibold text-navy-950">Nearby Landmarks</h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {land.nearbyLandmarks.map((landmark) => (
                      <span key={landmark} className="rounded-full bg-ice-100 px-3 py-1.5 text-xs font-semibold text-brand-700">
                        {landmark}
                      </span>
                    ))}
                  </div>
                </>
              ) : null}

              <h2 className="mt-8 font-serif text-xl font-semibold text-navy-950">Plot Boundary &amp; Location</h2>
              <p className="mt-2 text-sm text-slate-muted">
                GPS coordinates: {land.lat.toFixed(5)}, {land.lng.toFixed(5)}
                {calculatedAreaSqm ? (
                  <> · Calculated boundary area: <strong className="text-navy-950">{Math.round(calculatedAreaSqm).toLocaleString("en-GH")} sqm</strong> ({calculatedAreaAcres?.toFixed(2)} acres)</>
                ) : null}
              </p>
              <div className="mt-3 h-[420px] overflow-hidden rounded-2xl border border-ice-200">
                {polygonPoints.length >= 3 ? (
                  <LandPolygonMap points={polygonPoints} />
                ) : (
                  <div className="flex h-full items-center justify-center bg-ice-100 text-sm text-slate-muted">
                    Boundary survey not yet digitised for this parcel.
                  </div>
                )}
              </div>

              {polygonPoints.length > 0 ? (
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {polygonPoints.map((point, index) => (
                    <div key={index} className="rounded-xl border border-ice-200 bg-white p-3 text-xs">
                      <p className="font-semibold text-navy-950">Point {index + 1}</p>
                      <p className="text-slate-muted">{point.lat.toFixed(5)}, {point.lng.toFixed(5)}</p>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            <aside className="h-fit space-y-6">
              <div className="rounded-3xl border border-ice-200 bg-white p-6">
                <p className="text-2xl font-bold text-brand-600">{formatGHS(Number(land.price))}</p>
                <div className="mt-4 flex gap-2">
                  <FavoriteButton landId={land.id} initialFavorited={favoriteIds.landIds.has(land.id)} path={path} variant="full" />
                  <CompareButton landId={land.id} initialComparing={comparisonIds.landIds.has(land.id)} path={path} />
                  <ShareButton title={land.title} />
                </div>

                {land.agent ? (
                  <div className="mt-6 border-t border-ice-100 pt-6">
                    <p className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-muted">Listing Agent</p>
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-sky-500 text-sm font-bold text-white">
                        {land.agent.user.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                      </div>
                      <div>
                        <p className="font-semibold text-navy-950">{land.agent.user.name}</p>
                        <p className="text-xs text-slate-muted">{land.agent.title}</p>
                      </div>
                    </div>
                    <div className="mt-3 space-y-2">
                      {land.agent.user.phone ? (
                        <a href={`tel:${land.agent.user.phone}`} className="flex items-center gap-2 text-sm font-medium text-navy-950 hover:text-brand-600">
                          <Phone size={15} /> {land.agent.user.phone}
                        </a>
                      ) : null}
                      <a href={`mailto:${land.agent.user.email}`} className="flex items-center gap-2 text-sm font-medium text-navy-950 hover:text-brand-600">
                        <Mail size={15} /> {land.agent.user.email}
                      </a>
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="rounded-3xl border border-ice-200 bg-white p-6">
                <h2 className="font-serif text-lg font-semibold text-navy-950">Enquire about this parcel</h2>
                <p className="mt-1 mb-4 text-sm text-slate-muted">We&apos;ll connect you with the listing agent directly.</p>
                <ListingEnquiryForm landId={land.id} agentId={land.agentId} defaultSubject={`I'm interested in ${land.title}`} />
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      {related.length > 0 ? (
        <Section className="bg-ice-50/60">
          <Container>
            <h2 className="mb-6 font-serif text-2xl font-semibold text-navy-950">Similar Land Nearby</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <LandCard key={item.id} land={item} />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
