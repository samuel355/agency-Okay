import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import * as Icons from "lucide-react";
import { getServices } from "@/lib/data/services";
import { Container, Section } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Property sales, land acquisition, property management, valuation, development, investment advisory, documentation, marketing, facility management, and consultancy.",
  alternates: { canonical: "/services" }
};

type IconName = keyof typeof Icons;

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <>
      <section className="relative flex min-h-[54vh] items-end overflow-hidden pb-16 pt-40">
        <Image
          src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1800&q=85"
          alt="Modern real estate advisory office"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-brand-700/55 to-sky-500/15" />
        <Container className="relative z-10">
          <Eyebrow className="border border-sky-400/30 bg-white/10 text-sky-300">Services</Eyebrow>
          <h1 className="max-w-2xl font-serif text-4xl font-semibold leading-tight text-white md:text-5xl">
            Complete real estate support under one roof.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/80">
            Land, homes, legal work, valuation, development, and investment advisory delivered by one coordinated
            specialist team across Ghana.
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = (Icons[service.icon as IconName] ?? Icons.Sparkles) as React.ComponentType<{ size?: number }>;
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group relative overflow-hidden rounded-3xl border border-ice-200 bg-white p-8 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(15,76,129,0.14)]"
                >
                  <span className="absolute right-6 top-6 text-4xl font-bold text-ice-100">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-ice-100 to-ice-200 text-brand-600">
                    <Icon size={24} />
                  </div>
                  <h2 className="mt-5 font-serif text-xl font-semibold text-navy-950">{service.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-muted">{service.overview}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 group-hover:underline">
                    Learn more <ArrowRight size={15} />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section className="bg-gradient-to-br from-navy-950 via-brand-700 to-sky-500">
        <Container className="flex flex-col items-center gap-5 text-center text-white">
          <h2 className="font-serif text-3xl font-semibold md:text-4xl">Not sure which service you need?</h2>
          <p className="max-w-lg text-white/80">
            Tell us your goals and our team will recommend the right combination of services for your situation.
          </p>
          <ButtonLink href="/contact" variant="secondary">
            Talk to a Specialist
          </ButtonLink>
        </Container>
      </Section>
    </>
  );
}
