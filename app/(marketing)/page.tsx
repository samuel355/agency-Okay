import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Headset,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users
} from "lucide-react";
import { getSiteSettings, getPartners, getTestimonials } from "@/lib/data/site";
import { getFeaturedProperties, getFeaturedLands } from "@/lib/data/listings";
import { getServices } from "@/lib/data/services";
import { getLeadershipTeam } from "@/lib/data/team";
import { getFeaturedLocations } from "@/lib/data/locations";
import { getPublishedArticles } from "@/lib/data/articles";
import { HeroSearch } from "@/components/sections/HeroSearch";
import { PropertyCard } from "@/components/listings/PropertyCard";
import { LandCard } from "@/components/listings/LandCard";
import { SectionHeading, Eyebrow } from "@/components/ui/SectionHeading";
import { Container, Section } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Premium Properties & Land in Ghana",
  description:
    "Discover premium properties, verified land parcels, and full-service real estate solutions across Accra, Kumasi, Takoradi, and beyond.",
  alternates: { canonical: "/" }
};

const reasons = [
  { icon: ShieldCheck, title: "Verified Every Time", description: "Title searches, surveys, and physical inspections on every listing before it reaches you." },
  { icon: Users, title: "Regional Experts", description: "Licensed agents, lawyers, and surveyors across Accra, Kumasi, and Takoradi." },
  { icon: Headset, title: "Concierge Support", description: "One point of contact from first enquiry through to handover and beyond." },
  { icon: TrendingUp, title: "Data-Driven Advice", description: "Market intelligence and transaction data behind every valuation and recommendation." }
];

export default async function HomePage() {
  const [settings, properties, lands, services, team, locations, testimonials, partners, articles] = await Promise.all([
    getSiteSettings(),
    getFeaturedProperties(3),
    getFeaturedLands(3),
    getServices(),
    getLeadershipTeam(),
    getFeaturedLocations(),
    getTestimonials(true),
    getPartners(),
    getPublishedArticles({ take: 3 })
  ]);

  const stats = (settings.stats as { label: string; value: string }[]) ?? [];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pb-20 pt-36 md:pb-28 md:pt-44">
        <Image
          src="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1800&q=85"
          alt="Premium residential estate in Accra, Ghana"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/92 via-brand-700/60 to-sky-500/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-navy-950/10" />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 items-end gap-14 lg:grid-cols-[1.1fr_430px]">
            <div>
              <Eyebrow className="border border-sky-400/30 bg-white/10 text-sky-300">Premium Ghanaian Real Estate</Eyebrow>
              <h1 className="max-w-2xl text-balance font-serif text-5xl font-semibold leading-[0.98] text-white md:text-6xl lg:text-7xl">
                Where Dreams Find Their Address
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
                Discover premium properties, verified land parcels, and seamless real estate solutions across Ghana&apos;s
                most desirable locations. From acquisition to ownership, we handle everything.
              </p>
              <div className="mt-8">
                <HeroSearch />
              </div>
              {stats.length > 0 ? (
                <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-white/15 bg-white/10 p-4 text-white backdrop-blur"
                    >
                      <p className="text-lg font-bold leading-tight">{stat.value}</p>
                      <p className="text-xs text-white/70">{stat.label}</p>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            {properties[0] ? (
              <aside className="hidden overflow-hidden rounded-[28px] border border-white/70 bg-white/95 shadow-[0_34px_100px_rgba(2,25,58,0.36)] backdrop-blur lg:block">
                <div className="relative aspect-[1.15/1]">
                  {properties[0].images[0] ? (
                    <Image
                      src={properties[0].images[0].url}
                      alt={properties[0].images[0].alt}
                      fill
                      sizes="420px"
                      className="object-cover"
                    />
                  ) : null}
                  <span className="absolute left-4 top-4 rounded-full bg-navy-950/75 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-white backdrop-blur">
                    Featured
                  </span>
                </div>
                <div className="space-y-3 p-6">
                  <p className="text-xs font-bold uppercase tracking-wide text-brand-600">
                    {properties[0].location.name}, {properties[0].location.city}
                  </p>
                  <h2 className="font-serif text-2xl font-semibold leading-tight text-navy-950">{properties[0].title}</h2>
                  <p className="text-xl font-bold text-brand-600">
                    GH₵{Number(properties[0].price).toLocaleString("en-GH")}
                  </p>
                  <div className="flex items-center justify-between border-t border-ice-100 pt-3 text-sm">
                    <span className="flex items-center gap-1.5 text-slate-muted">
                      <BadgeCheck size={16} className="text-brand-600" /> Verified listing
                    </span>
                    <Link href={`/properties/${properties[0].slug}`} className="flex items-center gap-1 font-semibold text-brand-600 hover:underline">
                      View Details <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </aside>
            ) : null}
          </div>
        </Container>
      </section>

      {/* Trust band */}
      <Section className="border-b border-ice-200 !pb-12 !pt-14">
        <Container>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              { icon: ShieldCheck, title: "Verified Assets", copy: "Title, survey, registry, and physical verification on every listing." },
              { icon: Users, title: "Regional Experts", copy: "Agents, lawyers, surveyors, and analysts across Ghana's key markets." },
              { icon: Star, title: "Premium Service", copy: "Concierge-level support from first search to final handover." }
            ].map((item) => (
              <div key={item.title} className="flex flex-col gap-3 rounded-2xl border border-ice-200 bg-white p-6">
                <item.icon size={26} className="text-brand-600" />
                <p className="font-semibold text-navy-950">{item.title}</p>
                <p className="text-sm leading-relaxed text-slate-muted">{item.copy}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Featured properties */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Featured Properties"
            title="Curated homes across Ghana's most desirable addresses."
            action={
              <ButtonLink href="/properties" variant="secondary">
                Browse All Properties <ArrowRight size={16} />
              </ButtonLink>
            }
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </Container>
      </Section>

      {/* Featured lands */}
      <Section className="bg-ice-50/60">
        <Container>
          <SectionHeading
            eyebrow="Featured Land Parcels"
            title="Verified plots with clean title, ready for development."
            action={
              <ButtonLink href="/lands" variant="secondary">
                Browse All Land <ArrowRight size={16} />
              </ButtonLink>
            }
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {lands.map((land) => (
              <LandCard key={land.id} land={land} />
            ))}
          </div>
        </Container>
      </Section>

      {/* Company intro */}
      <Section>
        <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[32px] shadow-brand-lg lg:aspect-square">
            <Image
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1400&q=80"
              alt="Modern residential exterior with landscaped entry in Accra"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <Eyebrow>About {settings.companyName}</Eyebrow>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-navy-950 md:text-4xl">
              Building Dreams, Delivering Trust Since 2010
            </h2>
            <p className="mt-5 leading-relaxed text-slate-muted">
              Founded by visionary real estate professionals, LuxeEstate Africa began with a simple mission: to
              transform Ghana&apos;s real estate landscape through transparency, technology, and exceptional service.
            </p>
            <p className="mt-4 leading-relaxed text-slate-muted">
              Our mission is to democratize access to premium real estate by combining local expertise with global
              standards, making ownership accessible, secure, and rewarding.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Integrity", "Excellence", "Transparency", "Innovation", "Community"].map((value) => (
                <span key={value} className="rounded-full bg-ice-100 px-3.5 py-1.5 text-sm font-semibold text-brand-700">
                  {value}
                </span>
              ))}
            </div>
            <ButtonLink href="/about" className="mt-8">
              Learn Our Story <ArrowRight size={16} />
            </ButtonLink>
          </div>
        </Container>
      </Section>

      {/* Services preview */}
      <Section className="bg-gradient-to-b from-ice-50 to-white">
        <Container>
          <SectionHeading
            eyebrow="Services"
            title="Everything serious buyers, sellers, and investors need."
            action={
              <ButtonLink href="/services" variant="secondary">
                View All Services <ArrowRight size={16} />
              </ButtonLink>
            }
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group rounded-2xl border border-ice-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,76,129,0.12)]"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-ice-100 to-ice-200 text-brand-600">
                  <Sparkles size={22} />
                </div>
                <h3 className="text-lg font-semibold text-navy-950">{service.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-muted">{service.overview}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 group-hover:underline">
                  Learn more <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* Why choose us */}
      <Section>
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Why Choose Us"
            title="A full-service platform, built for high-stakes decisions."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason) => (
              <div key={reason.title} className="rounded-2xl border border-ice-200 bg-white p-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-ice-100 text-brand-600">
                  <reason.icon size={22} />
                </div>
                <h3 className="font-semibold text-navy-950">{reason.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-muted">{reason.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Team preview */}
      {team.length > 0 ? (
        <Section className="bg-ice-50/60">
          <Container>
            <SectionHeading
              eyebrow="Leadership"
              title="Experienced operators across sales, law, technology, and surveying."
              action={
                <ButtonLink href="/team" variant="secondary">
                  Meet Our Team <ArrowRight size={16} />
                </ButtonLink>
              }
            />
            <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
              {team.slice(0, 3).map((member) => (
                <Link
                  key={member.slug}
                  href={`/team/${member.slug}`}
                  className="group overflow-hidden rounded-2xl border border-ice-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,76,129,0.12)]"
                >
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={member.photoUrl}
                      alt={member.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-navy-950">{member.name}</h3>
                    <p className="text-sm text-brand-600">{member.role}</p>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {/* Featured locations */}
      {locations.length > 0 ? (
        <Section>
          <Container>
            <SectionHeading eyebrow="Featured Locations" title="Explore Ghana's most sought-after neighbourhoods." />
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {locations.slice(0, 4).map((location) => (
                <Link
                  key={location.slug}
                  href={`/properties?location=${location.slug}`}
                  className="group relative overflow-hidden rounded-2xl"
                >
                  <div className="relative aspect-[3/4]">
                    {location.heroImage ? (
                      <Image
                        src={location.heroImage}
                        alt={location.name}
                        fill
                        sizes="(max-width: 768px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : null}
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-white/80">
                        <MapPin size={13} /> {location.city}
                      </p>
                      <h3 className="mt-1 font-serif text-xl font-semibold">{location.name}</h3>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {/* Testimonials */}
      <Section className="bg-navy-950">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Success Stories"
            title="Clients trust us with high-stakes decisions."
            className="[&_h2]:text-white [&_p]:text-white/70"
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <blockquote key={testimonial.id} className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white">
                <div className="mb-3 flex gap-0.5 text-amber-400">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-white/85">&ldquo;{testimonial.quote}&rdquo;</p>
                <cite className="mt-4 block text-sm font-semibold not-italic text-sky-300">
                  {testimonial.authorName}
                  {testimonial.authorRole ? <span className="text-white/50"> — {testimonial.authorRole}</span> : null}
                </cite>
              </blockquote>
            ))}
          </div>
        </Container>
      </Section>

      {/* Partners */}
      {partners.length > 0 ? (
        <Section className="!py-14">
          <Container>
            <p className="mb-8 text-center text-xs font-bold uppercase tracking-widest text-slate-muted">
              Trusted Partners &amp; Affiliations
            </p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
              {partners.map((partner) => (
                <div
                  key={partner.id}
                  className="flex items-center justify-center rounded-xl border border-ice-200 bg-white px-3 py-4 text-center text-xs font-semibold text-slate-muted"
                >
                  {partner.name}
                </div>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {/* Latest insights */}
      {articles.length > 0 ? (
        <Section className="bg-ice-50/60">
          <Container>
            <SectionHeading
              eyebrow="Insights"
              title="Market intelligence for confident decisions."
              action={
                <ButtonLink href="/news" variant="secondary">
                  View All Insights <ArrowRight size={16} />
                </ButtonLink>
              }
            />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {articles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/news/${article.slug}`}
                  className="group overflow-hidden rounded-2xl border border-ice-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,76,129,0.12)]"
                >
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={article.coverImage}
                      alt={article.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-bold uppercase tracking-wide text-brand-600">{article.category}</p>
                    <h3 className="mt-2 line-clamp-2 font-semibold text-navy-950">{article.title}</h3>
                    <p className="mt-2 text-xs text-slate-muted">
                      {article.publishedAt ? formatDate(article.publishedAt) : null}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {/* Final CTA + newsletter */}
      <Section className="bg-gradient-to-br from-navy-950 via-brand-700 to-sky-500">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="text-white">
            <Eyebrow className="border border-white/25 bg-white/10 text-white">Ready When You Are</Eyebrow>
            <h2 className="font-serif text-3xl font-semibold leading-tight md:text-4xl">
              Let&apos;s find your next address, together.
            </h2>
            <p className="mt-4 max-w-md text-white/80">
              Tell us what you want to buy, sell, or invest in. Our team will match you with the right specialist
              within one business day.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/contact" variant="secondary">
                Request a Consultation <ArrowRight size={16} />
              </ButtonLink>
              <ButtonLink href="/properties" variant="outline">
                Browse Listings
              </ButtonLink>
            </div>
          </div>
          <div className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur">
            <div className="mb-3 flex items-center gap-2 text-white">
              <Award size={20} />
              <h3 className="font-semibold">Stay ahead of the market</h3>
            </div>
            <p className="mb-5 text-sm text-white/75">
              Subscribe for monthly insights on listings, land, and investment trends across Ghana.
            </p>
            <NewsletterForm />
          </div>
        </Container>
      </Section>
    </>
  );
}
