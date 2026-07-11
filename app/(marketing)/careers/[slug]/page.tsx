import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Briefcase, CheckCircle2, MapPin } from "lucide-react";
import { getCareerBySlug, getCareerSlugs } from "@/lib/data/careers";
import { Container, Section } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { CareerApplicationForm } from "@/components/forms/CareerApplicationForm";

const typeLabels: Record<string, string> = {
  FULL_TIME: "Full-Time",
  PART_TIME: "Part-Time",
  CONTRACT: "Contract",
  INTERNSHIP: "Internship"
};

export async function generateStaticParams() {
  const slugs = await getCareerSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const career = await getCareerBySlug(slug);
  if (!career) return {};
  return {
    title: career.title,
    description: career.description,
    alternates: { canonical: `/careers/${career.slug}` }
  };
}

export default async function CareerDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const career = await getCareerBySlug(slug);
  if (!career) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: career.title,
    description: career.description,
    datePosted: career.postedAt.toISOString(),
    employmentType: career.type,
    hiringOrganization: { "@type": "Organization", name: "LuxeEstate Africa" },
    jobLocation: { "@type": "Place", address: career.location }
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Section className="!pt-36">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_380px]">
          <div>
            <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-slate-muted">
              <Link href="/careers" className="hover:text-brand-600">Careers</Link>
              <span>/</span>
              <span className="text-navy-950">{career.title}</span>
            </nav>

            <div className="flex flex-wrap gap-2">
              <Badge tone="brand">{typeLabels[career.type]}</Badge>
              <Badge tone="neutral">{career.department}</Badge>
            </div>
            <h1 className="mt-3 font-serif text-3xl font-semibold text-navy-950 md:text-4xl">{career.title}</h1>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-muted">
              <MapPin size={15} /> {career.location}
              <Briefcase size={15} className="ml-3" /> {career.department}
            </p>

            <p className="mt-6 leading-relaxed text-slate-muted">{career.description}</p>

            <h2 className="mt-8 font-semibold text-navy-950">Responsibilities</h2>
            <ul className="mt-3 space-y-2">
              {career.responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-muted">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-brand-600" /> {item}
                </li>
              ))}
            </ul>

            <h2 className="mt-8 font-semibold text-navy-950">Requirements</h2>
            <ul className="mt-3 space-y-2">
              {career.requirements.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-muted">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-brand-600" /> {item}
                </li>
              ))}
            </ul>
          </div>

          <aside className="h-fit rounded-3xl border border-ice-200 bg-white p-6">
            <h2 className="font-serif text-xl font-semibold text-navy-950">Apply for this role</h2>
            <p className="mt-1 mb-5 text-sm text-slate-muted">Submit your details and we&apos;ll review your application.</p>
            <CareerApplicationForm careerId={career.id} />
          </aside>
        </Container>
      </Section>
    </>
  );
}
