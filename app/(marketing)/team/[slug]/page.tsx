import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Award, GraduationCap, Mail, Phone, Linkedin, Twitter, Star } from "lucide-react";
import { getTeamMemberBySlug, getTeamMemberSlugs } from "@/lib/data/team";
import { PropertyCard } from "@/components/listings/PropertyCard";
import { LandCard } from "@/components/listings/LandCard";
import { Container, Section } from "@/components/ui/Container";

export async function generateStaticParams() {
  const slugs = await getTeamMemberSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const member = await getTeamMemberBySlug(slug);
  if (!member) return {};
  return {
    title: member.name,
    description: `${member.role} at LuxeEstate Africa. ${member.bio.slice(0, 140)}`,
    alternates: { canonical: `/team/${member.slug}` }
  };
}

export default async function TeamMemberPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const member = await getTeamMemberBySlug(slug);
  if (!member) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: member.name,
    jobTitle: member.role,
    worksFor: { "@type": "Organization", name: "LuxeEstate Africa" }
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Section className="!pt-36">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-slate-muted">
            <Link href="/team" className="hover:text-brand-600">Team</Link>
            <span>/</span>
            <span className="text-navy-950">{member.name}</span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[340px_1fr]">
            <div>
              <div className="relative aspect-square overflow-hidden rounded-3xl shadow-brand">
                <Image src={member.photoUrl} alt={member.name} fill sizes="340px" className="object-cover" />
              </div>
              <div className="mt-5 space-y-2.5 rounded-2xl border border-ice-200 bg-white p-5">
                {member.email ? (
                  <a href={`mailto:${member.email}`} className="flex items-center gap-2.5 text-sm font-medium text-navy-950 hover:text-brand-600">
                    <Mail size={16} className="text-brand-600" /> {member.email}
                  </a>
                ) : null}
                {member.phone ? (
                  <a href={`tel:${member.phone}`} className="flex items-center gap-2.5 text-sm font-medium text-navy-950 hover:text-brand-600">
                    <Phone size={16} className="text-brand-600" /> {member.phone}
                  </a>
                ) : null}
                {(member.linkedinUrl || member.twitterUrl) ? (
                  <div className="flex gap-2 pt-2">
                    {member.linkedinUrl ? (
                      <a href={member.linkedinUrl} target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full border border-ice-200 text-navy-950 hover:bg-ice-50" aria-label="LinkedIn">
                        <Linkedin size={16} />
                      </a>
                    ) : null}
                    {member.twitterUrl ? (
                      <a href={member.twitterUrl} target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full border border-ice-200 text-navy-950 hover:bg-ice-50" aria-label="Twitter">
                        <Twitter size={16} />
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>

            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-brand-600">{member.department}</p>
              <h1 className="mt-1 font-serif text-3xl font-semibold text-navy-950 md:text-4xl">{member.name}</h1>
              <p className="mt-1 text-lg text-slate-muted">{member.role}</p>

              <p className="mt-6 leading-relaxed text-slate-muted">{member.bio}</p>

              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {member.qualifications.length > 0 ? (
                  <div>
                    <h2 className="flex items-center gap-2 font-semibold text-navy-950">
                      <GraduationCap size={18} className="text-brand-600" /> Qualifications
                    </h2>
                    <ul className="mt-3 space-y-2 text-sm text-slate-muted">
                      {member.qualifications.map((q) => (
                        <li key={q} className="flex gap-2">
                          <span className="text-brand-600">•</span> {q}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {member.specializations.length > 0 ? (
                  <div>
                    <h2 className="flex items-center gap-2 font-semibold text-navy-950">
                      <Star size={18} className="text-brand-600" /> Specialisations
                    </h2>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {member.specializations.map((s) => (
                        <span key={s} className="rounded-full bg-ice-100 px-3 py-1.5 text-xs font-semibold text-brand-700">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>

              {member.yearsExperience ? (
                <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-ice-200 bg-white px-4 py-2.5">
                  <Award size={18} className="text-brand-600" />
                  <span className="text-sm font-semibold text-navy-950">{member.yearsExperience}+ years of experience</span>
                </div>
              ) : null}
            </div>
          </div>
        </Container>
      </Section>

      {member.agent && (member.agent.properties.length > 0 || member.agent.lands.length > 0) ? (
        <Section className="bg-ice-50/60">
          <Container>
            <h2 className="mb-6 font-serif text-2xl font-semibold text-navy-950">Active Listings by {member.name}</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {member.agent.properties.map((property) => (
                <PropertyCard key={property.id} property={{ ...property, agent: null }} />
              ))}
              {member.agent.lands.map((land) => (
                <LandCard key={land.id} land={{ ...land, agent: null }} />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
