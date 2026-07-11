import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import * as Icons from "lucide-react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getServiceBySlug, getServiceSlugs } from "@/lib/data/services";
import { Container, Section } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

type IconName = keyof typeof Icons;

interface ServiceProcessStep {
  step: number;
  title: string;
  description: string;
}

export async function generateStaticParams() {
  const slugs = await getServiceSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.overview,
    alternates: { canonical: `/services/${service.slug}` }
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  const Icon = (Icons[service.icon as IconName] ?? Icons.Sparkles) as React.ComponentType<{ size?: number }>;
  const process = service.process as unknown as ServiceProcessStep[];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.overview,
    provider: { "@type": "RealEstateAgent", name: "LuxeEstate Africa" },
    areaServed: "Ghana"
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="relative flex min-h-[46vh] items-end overflow-hidden pb-14 pt-36">
        <Image
          src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1800&q=85"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/92 via-brand-700/60 to-sky-500/15" />
        <Container className="relative z-10">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-white/70">
            <Link href="/services" className="hover:text-white">Services</Link>
            <span>/</span>
            <span className="text-white">{service.title}</span>
          </nav>
          <Eyebrow className="border border-sky-400/30 bg-white/10 text-sky-300">Service</Eyebrow>
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white">
              <Icon size={28} />
            </div>
            <h1 className="max-w-2xl font-serif text-3xl font-semibold leading-tight text-white md:text-5xl">
              {service.headline}
            </h1>
          </div>
        </Container>
      </section>

      <Section>
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-serif text-2xl font-semibold text-navy-950">Overview</h2>
            <p className="mt-3 leading-relaxed text-slate-muted">{service.overview}</p>

            <h2 className="mt-10 font-serif text-2xl font-semibold text-navy-950">Benefits</h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5 rounded-xl border border-ice-200 bg-white p-4 text-sm text-navy-950">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-brand-600" />
                  {benefit}
                </li>
              ))}
            </ul>

            <h2 className="mt-10 font-serif text-2xl font-semibold text-navy-950">Our Process</h2>
            <ol className="mt-4 space-y-4">
              {process.map((step) => (
                <li key={step.step} className="flex gap-4 rounded-xl border border-ice-200 bg-white p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
                    {step.step}
                  </span>
                  <div>
                    <p className="font-semibold text-navy-950">{step.title}</p>
                    <p className="mt-1 text-sm text-slate-muted">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>

            {service.faqs.length > 0 ? (
              <>
                <h2 className="mt-10 font-serif text-2xl font-semibold text-navy-950">Frequently Asked Questions</h2>
                <div className="mt-4 space-y-3">
                  {service.faqs.map((faq) => (
                    <details key={faq.id} className="group rounded-xl border border-ice-200 bg-white p-4">
                      <summary className="cursor-pointer list-none font-semibold text-navy-950 marker:content-none">
                        {faq.question}
                      </summary>
                      <p className="mt-2 text-sm leading-relaxed text-slate-muted">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </>
            ) : null}
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-ice-200 bg-white p-6">
              <h3 className="font-semibold text-navy-950">Coverage</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {service.categories.map((category) => (
                  <span key={category} className="rounded-full bg-ice-100 px-3 py-1.5 text-xs font-semibold text-brand-700">
                    {category}
                  </span>
                ))}
              </div>
            </div>

            {service.related.length > 0 ? (
              <div className="rounded-2xl border border-ice-200 bg-white p-6">
                <h3 className="font-semibold text-navy-950">Related Services</h3>
                <div className="mt-3 space-y-2">
                  {service.related.map((related) => (
                    <Link
                      key={related.slug}
                      href={`/services/${related.slug}`}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-navy-950 hover:bg-ice-50"
                    >
                      {related.title}
                      <ArrowRight size={14} className="text-brand-600" />
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="rounded-2xl bg-gradient-to-br from-navy-950 via-brand-700 to-sky-500 p-6 text-white">
              <h3 className="font-serif text-lg font-semibold">Ready to get started?</h3>
              <p className="mt-2 text-sm text-white/80">
                Speak with a specialist about {service.title.toLowerCase()} today.
              </p>
              <ButtonLink href="/contact" variant="secondary" className="mt-4 w-full">
                Request a Consultation
              </ButtonLink>
            </div>
          </aside>
        </Container>
      </Section>
    </>
  );
}
