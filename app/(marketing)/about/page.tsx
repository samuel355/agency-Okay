import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Award,
  Building2,
  CalendarCheck,
  HandCoins,
  ShieldCheck,
  Target,
  Telescope,
  TrendingUp
} from "lucide-react";
import { getSiteSettings, getOfficeLocations, getPartners } from "@/lib/data/site";
import { getLeadershipTeam } from "@/lib/data/team";
import { Container, Section } from "@/components/ui/Container";
import { SectionHeading, Eyebrow } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about LuxeEstate Africa's history, mission, vision, values, and the team building trust in Ghana's real estate market since 2010.",
  alternates: { canonical: "/about" }
};

const values = [
  { title: "Integrity", copy: "We do what we say, always — even when it costs us the sale." },
  { title: "Excellence", copy: "Mediocrity is not in our vocabulary, from photography to paperwork." },
  { title: "Transparency", copy: "You will never have to guess with us. Every fee and fact, upfront." },
  { title: "Innovation", copy: "We constantly challenge stale industry habits with better tools." },
  { title: "Community", copy: "Building generational wealth through shared success, not just transactions." }
];

const milestones = [
  { year: "2010", title: "Founded in Accra", copy: "LuxeEstate Africa opens its first office with a team of five agents." },
  { year: "2014", title: "Legal & Documentation Desk", copy: "In-house legal team launched to handle title verification and conveyancing." },
  { year: "2017", title: "Kumasi Office Opens", copy: "Expansion into the Ashanti Region to serve growing demand outside Accra." },
  { year: "2020", title: "Digital Platform Launch", copy: "First online listing platform with verified polygon-mapped land parcels." },
  { year: "2023", title: "Takoradi Office Opens", copy: "Coverage extended to the Western Region's growing commercial corridor." },
  { year: "2026", title: "1,200+ Listings Managed", copy: "LuxeEstate becomes one of Ghana's most active full-service agencies." }
];

const certifications = [
  "Ghana Real Estate Developers Association (GREDA) Member",
  "Ghana Institution of Surveyors Registered Valuers",
  "Licensed Real Estate Agency, Registrar-General's Department",
  "Data Protection Commission Registered"
];

export default async function AboutPage() {
  const [settings, team, offices, partners] = await Promise.all([
    getSiteSettings(),
    getLeadershipTeam(),
    getOfficeLocations(),
    getPartners()
  ]);
  const stats = (settings.stats as { label: string; value: string }[]) ?? [];

  return (
    <>
      <section className="relative flex min-h-[64vh] items-end overflow-hidden pb-20 pt-40">
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85"
          alt="Modern Accra business district skyline"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-brand-700/55 to-sky-500/15" />
        <Container className="relative z-10">
          <Eyebrow className="border border-sky-400/30 bg-white/10 text-sky-300">About Us</Eyebrow>
          <h1 className="max-w-2xl font-serif text-4xl font-semibold leading-tight text-white md:text-6xl">
            Building Dreams, Delivering Trust Since 2010
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/80">
            {settings.companyName} is a full-service real estate ecosystem built for transparent, secure, and
            rewarding property ownership across Ghana.
          </p>
        </Container>
      </section>

      <Section>
        <Container className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <article className="rounded-2xl border border-ice-200 bg-white p-8">
            <Building2 size={30} className="text-brand-600" />
            <h2 className="mt-4 font-serif text-xl font-semibold text-navy-950">Our Story</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-muted">
              Founded by visionary real estate professionals, LuxeEstate Africa began with a simple mission: to
              transform Ghana&apos;s real estate landscape through transparency, technology, and exceptional
              service. What started as a small brokerage in Accra has grown into a regional platform serving
              thousands of buyers, sellers, investors, and landlords.
            </p>
          </article>
          <article className="rounded-2xl border border-ice-200 bg-white p-8">
            <Target size={30} className="text-brand-600" />
            <h2 className="mt-4 font-serif text-xl font-semibold text-navy-950">Our Mission</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-muted">
              To democratize access to premium real estate by combining local expertise with global standards,
              making property ownership accessible, secure, and rewarding for every Ghanaian and diaspora client.
            </p>
          </article>
          <article className="rounded-2xl border border-ice-200 bg-white p-8">
            <Telescope size={30} className="text-brand-600" />
            <h2 className="mt-4 font-serif text-xl font-semibold text-navy-950">Our Vision</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-muted">
              To become Ghana&apos;s most trusted real estate partner, recognised for innovation, integrity, and
              impact in shaping the country&apos;s urban and rural land future.
            </p>
          </article>
        </Container>
      </Section>

      <Section className="bg-ice-50/60">
        <Container>
          <SectionHeading eyebrow="Core Values" title="Clear standards for high-stakes property decisions." />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((value) => (
              <div key={value.title} className="rounded-2xl border border-ice-200 bg-white p-6">
                <ShieldCheck size={24} className="text-brand-600" />
                <p className="mt-3 font-semibold text-navy-950">{value.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-muted">{value.copy}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {stats.length > 0 ? (
        <Section className="bg-gradient-to-br from-navy-950 via-brand-700 to-sky-500">
          <Container>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/15 bg-white/10 p-6 text-center text-white">
                  <p className="text-2xl font-bold md:text-3xl">{stat.value}</p>
                  <p className="mt-1 text-xs text-white/75">{stat.label}</p>
                </div>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <Section>
        <Container>
          <SectionHeading eyebrow="Milestones" title="Achievements that shaped where we are today." />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {milestones.map((milestone) => (
              <div key={milestone.year} className="rounded-2xl border border-ice-200 bg-white p-6">
                <div className="mb-3 flex items-center gap-2 text-brand-600">
                  <CalendarCheck size={18} />
                  <span className="text-sm font-bold">{milestone.year}</span>
                </div>
                <p className="font-semibold text-navy-950">{milestone.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-muted">{milestone.copy}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-ice-50/60">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Certifications" title="Recognised and regulated across every market we serve." className="mb-6" />
            <ul className="space-y-3">
              {certifications.map((cert) => (
                <li key={cert} className="flex items-start gap-3 rounded-xl border border-ice-200 bg-white p-4 text-sm text-navy-950">
                  <Award size={18} className="mt-0.5 shrink-0 text-brand-600" />
                  {cert}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Corporate Profile" title="Where we operate." className="mb-6" />
            <div className="space-y-3">
              {offices.map((office) => (
                <div key={office.id} className="flex items-start gap-3 rounded-xl border border-ice-200 bg-white p-4">
                  <TrendingUp size={18} className="mt-0.5 shrink-0 text-brand-600" />
                  <div>
                    <p className="font-semibold text-navy-950">
                      {office.name} {office.isHeadquarters ? <span className="text-xs font-bold uppercase text-brand-600">HQ</span> : null}
                    </p>
                    <p className="text-sm text-slate-muted">{office.addressLine}, {office.city}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {team.length > 0 ? (
        <Section>
          <Container>
            <SectionHeading
              eyebrow="Leadership"
              title="The team steering our mission forward."
              action={
                <ButtonLink href="/team" variant="secondary">
                  Meet the Full Team
                </ButtonLink>
              }
            />
            <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
              {team.map((member) => (
                <Link key={member.slug} href={`/team/${member.slug}`} className="group text-center">
                  <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-2xl">
                    <Image src={member.photoUrl} alt={member.name} fill sizes="200px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <p className="mt-3 font-semibold text-navy-950">{member.name}</p>
                  <p className="text-xs text-brand-600">{member.role}</p>
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {partners.length > 0 ? (
        <Section className="bg-ice-50/60">
          <Container>
            <p className="mb-6 text-center text-xs font-bold uppercase tracking-widest text-slate-muted">
              Banking, Legal, and Technology Partners
            </p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {partners.map((partner) => (
                <div key={partner.id} className="flex items-center justify-center rounded-xl border border-ice-200 bg-white p-4 text-center text-xs font-semibold text-slate-muted">
                  {partner.name}
                </div>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <Section className="bg-gradient-to-br from-navy-950 via-brand-700 to-sky-500">
        <Container className="flex flex-col items-center gap-5 text-center text-white">
          <HandCoins size={32} />
          <h2 className="font-serif text-3xl font-semibold md:text-4xl">Ready to work with a team you can trust?</h2>
          <p className="max-w-lg text-white/80">
            Whether you&apos;re buying your first home or building a land portfolio, our specialists are ready to help.
          </p>
          <ButtonLink href="/contact" variant="secondary">
            Talk to Our Team
          </ButtonLink>
        </Container>
      </Section>
    </>
  );
}
