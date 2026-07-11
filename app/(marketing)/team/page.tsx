import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { GraduationCap, Mail, Phone } from "lucide-react";
import { getTeamMembers } from "@/lib/data/team";
import { Container, Section } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Our Team",
  description: "Meet the agents, lawyers, surveyors, analysts, and technologists behind LuxeEstate Africa.",
  alternates: { canonical: "/team" }
};

export default async function TeamPage() {
  const team = await getTeamMembers();
  const leadership = team.filter((member) => member.isLeadership);
  const specialists = team.filter((member) => !member.isLeadership);

  return (
    <>
      <section className="relative flex min-h-[54vh] items-end overflow-hidden pb-16 pt-40">
        <Image
          src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1800&q=85"
          alt="Professional real estate team in a modern meeting room"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-brand-700/55 to-sky-500/15" />
        <Container className="relative z-10">
          <Eyebrow className="border border-sky-400/30 bg-white/10 text-sky-300">Team</Eyebrow>
          <h1 className="max-w-2xl font-serif text-4xl font-semibold leading-tight text-white md:text-5xl">
            Specialists for every stage of ownership.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/80">
            Agents, lawyers, surveyors, analysts, and technologists working as one coordinated team across Ghana.
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <h2 className="mb-6 font-serif text-2xl font-semibold text-navy-950">Leadership</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {leadership.map((member, index) => (
              <Link
                key={member.slug}
                href={`/team/${member.slug}`}
                className={`group overflow-hidden rounded-3xl border border-ice-200 bg-white transition-all duration-200 hover:shadow-[0_28px_70px_rgba(15,76,129,0.14)] ${
                  index === 0 ? "md:col-span-2 md:grid md:grid-cols-[0.8fr_1fr]" : ""
                }`}
              >
                <div className={`relative ${index === 0 ? "aspect-[4/3] md:aspect-auto" : "aspect-[4/3]"}`}>
                  <Image
                    src={member.photoUrl}
                    alt={member.name}
                    fill
                    sizes="(max-width: 900px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-3 p-6">
                  <h3 className="font-serif text-xl font-semibold text-navy-950">{member.name}</h3>
                  <p className="text-sm font-semibold text-brand-600">{member.role}</p>
                  <p className="line-clamp-3 text-sm leading-relaxed text-slate-muted">{member.bio}</p>
                  {member.qualifications[0] ? (
                    <p className="flex items-center gap-2 text-xs text-slate-muted">
                      <GraduationCap size={14} className="shrink-0 text-brand-600" /> {member.qualifications[0]}
                    </p>
                  ) : null}
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {specialists.length > 0 ? (
        <Section className="bg-ice-50/60">
          <Container>
            <h2 className="mb-6 font-serif text-2xl font-semibold text-navy-950">Specialists</h2>
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
              {specialists.map((member) => (
                <Link
                  key={member.slug}
                  href={`/team/${member.slug}`}
                  className="group overflow-hidden rounded-2xl border border-ice-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,76,129,0.12)]"
                >
                  <div className="relative aspect-square">
                    <Image
                      src={member.photoUrl}
                      alt={member.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-navy-950">{member.name}</h3>
                    <p className="text-xs text-brand-600">{member.role}</p>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <Section>
        <Container className="flex flex-col items-center gap-3 rounded-3xl border border-ice-200 bg-white p-10 text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-600">Join Our Team</p>
          <h2 className="font-serif text-2xl font-semibold text-navy-950">We&apos;re always looking for great talent.</h2>
          <p className="max-w-md text-sm text-slate-muted">
            Explore open roles across sales, legal, surveying, property management, and marketing.
          </p>
          <div className="mt-2 flex gap-3">
            <Link href="/careers" className="rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">
              View Open Roles
            </Link>
            <Link href="/contact" className="flex items-center gap-2 rounded-xl border border-ice-200 px-5 py-2.5 text-sm font-semibold text-navy-950">
              <Mail size={15} /> Contact HR
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}
