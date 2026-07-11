import Image from "next/image";
import type { Metadata } from "next";
import { getGeneralFaqs } from "@/lib/data/faqs";
import { Container, Section } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers to common questions about buying land, verifying title, financing, fees, and the property transfer process in Ghana.",
  alternates: { canonical: "/faq" }
};

export default async function FaqPage() {
  const faqs = await getGeneralFaqs();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer }
    }))
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="relative flex min-h-[42vh] items-end overflow-hidden pb-14 pt-36">
        <Image
          src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1800&q=85"
          alt="Consultation meeting"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-brand-700/55 to-sky-500/15" />
        <Container className="relative z-10">
          <Eyebrow className="border border-sky-400/30 bg-white/10 text-sky-300">FAQ</Eyebrow>
          <h1 className="max-w-2xl font-serif text-4xl font-semibold leading-tight text-white md:text-5xl">
            Answers before your first consultation.
          </h1>
        </Container>
      </section>

      <Section>
        <Container className="max-w-3xl">
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.id} className="group rounded-xl border border-ice-200 bg-white p-5">
                <summary className="cursor-pointer list-none font-semibold text-navy-950 marker:content-none">
                  {faq.question}
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-slate-muted">{faq.answer}</p>
              </details>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center gap-3 rounded-2xl border border-ice-200 bg-ice-50/60 p-8 text-center">
            <p className="font-semibold text-navy-950">Still have questions?</p>
            <p className="text-sm text-slate-muted">Our team is happy to walk you through anything specific to your situation.</p>
            <ButtonLink href="/contact" className="mt-2">
              Contact Us
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </>
  );
}
