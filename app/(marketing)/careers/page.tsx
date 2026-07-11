import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Briefcase, MapPin } from "lucide-react";
import { getOpenCareers } from "@/lib/data/careers";
import { Container, Section } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { EmptyState } from "@/components/ui/EmptyState";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Careers",
  description: "Explore open roles at LuxeEstate Africa across sales, legal, surveying, property management, and marketing.",
  alternates: { canonical: "/careers" }
};

const typeLabels: Record<string, string> = {
  FULL_TIME: "Full-Time",
  PART_TIME: "Part-Time",
  CONTRACT: "Contract",
  INTERNSHIP: "Internship"
};

export default async function CareersPage() {
  const careers = await getOpenCareers();

  return (
    <>
      <section className="relative flex min-h-[46vh] items-end overflow-hidden pb-14 pt-36">
        <Image
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1800&q=85"
          alt="Team collaborating in a modern office"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-brand-700/55 to-sky-500/15" />
        <Container className="relative z-10">
          <Eyebrow className="border border-sky-400/30 bg-white/10 text-sky-300">Careers</Eyebrow>
          <h1 className="max-w-2xl font-serif text-4xl font-semibold leading-tight text-white md:text-5xl">
            Build the future of real estate in Ghana with us.
          </h1>
        </Container>
      </section>

      <Section>
        <Container>
          {careers.length === 0 ? (
            <EmptyState title="No open roles right now" description="Check back soon, or send us your CV for future consideration." />
          ) : (
            <div className="space-y-4">
              {careers.map((career) => (
                <Link
                  key={career.slug}
                  href={`/careers/${career.slug}`}
                  className="group flex flex-col gap-3 rounded-2xl border border-ice-200 bg-white p-6 transition-all duration-200 hover:border-brand-300 hover:shadow-[0_20px_50px_rgba(15,76,129,0.1)] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <h2 className="font-semibold text-navy-950 group-hover:text-brand-700">{career.title}</h2>
                    <div className="mt-2 flex flex-wrap gap-3 text-sm text-slate-muted">
                      <span className="flex items-center gap-1.5">
                        <Briefcase size={15} /> {career.department}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={15} /> {career.location}
                      </span>
                      <Badge tone="brand">{typeLabels[career.type]}</Badge>
                    </div>
                  </div>
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-brand-600">
                    View Role <ArrowRight size={15} />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
