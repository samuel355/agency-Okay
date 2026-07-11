import Image from "next/image";
import type { Metadata } from "next";
import { Building2, Clock, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { getSiteSettings, getOfficeLocations, getDepartmentContacts } from "@/lib/data/site";
import { getGeneralFaqs } from "@/lib/data/faqs";
import { Container, Section } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with LuxeEstate Africa for property sales, land acquisition, legal documentation, surveying, property management, or investment advisory.",
  alternates: { canonical: "/contact" }
};

export default async function ContactPage() {
  const [settings, offices, departments, faqs] = await Promise.all([
    getSiteSettings(),
    getOfficeLocations(),
    getDepartmentContacts(),
    getGeneralFaqs()
  ]);

  const headquarters = offices.find((office) => office.isHeadquarters) ?? offices[0];
  const businessHours = settings.businessHours as Record<string, string>;
  const socialLinks = [
    { icon: Facebook, href: settings.facebookUrl, label: "Facebook" },
    { icon: Twitter, href: settings.twitterUrl, label: "Twitter" },
    { icon: Instagram, href: settings.instagramUrl, label: "Instagram" },
    { icon: Linkedin, href: settings.linkedinUrl, label: "LinkedIn" }
  ].filter((social) => Boolean(social.href));

  return (
    <>
      <section className="relative flex min-h-[54vh] items-end overflow-hidden pb-16 pt-40">
        <Image
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=85"
          alt="Modern real estate office reception"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-brand-700/55 to-sky-500/15" />
        <Container className="relative z-10">
          <Eyebrow className="border border-sky-400/30 bg-white/10 text-sky-300">Contact Us</Eyebrow>
          <h1 className="max-w-2xl font-serif text-4xl font-semibold leading-tight text-white md:text-5xl">
            Talk to the right real estate specialist.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/80">
            Request a consultation for property purchase, land acquisition, legal documentation, surveying,
            management, or investment advisory.
          </p>
        </Container>
      </section>

      <Section>
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-navy-950">{settings.city} Headquarters</h2>
            <p className="mt-2 flex items-center gap-2 text-sm text-slate-muted">
              <Clock size={16} className="text-brand-600" />
              Mon–Fri {businessHours?.monday_friday} · Sat {businessHours?.saturday} · Sun {businessHours?.sunday}
            </p>
            <div className="mt-6 space-y-3">
              <a href={`tel:${settings.phone}`} className="flex items-center gap-3 rounded-xl border border-ice-200 bg-white p-4 text-sm font-medium text-navy-950 hover:border-brand-300">
                <Phone size={18} className="text-brand-600" /> {settings.phone}
              </a>
              <a href={`mailto:${settings.email}`} className="flex items-center gap-3 rounded-xl border border-ice-200 bg-white p-4 text-sm font-medium text-navy-950 hover:border-brand-300">
                <Mail size={18} className="text-brand-600" /> {settings.email}
              </a>
              <div className="flex items-start gap-3 rounded-xl border border-ice-200 bg-white p-4 text-sm font-medium text-navy-950">
                <MapPin size={18} className="mt-0.5 shrink-0 text-brand-600" /> {settings.addressLine}, {settings.city}
              </div>
            </div>

            {socialLinks.length > 0 ? (
              <div className="mt-5 flex gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href ?? "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-ice-200 text-navy-950 hover:bg-ice-50"
                  >
                    <social.icon size={17} />
                  </a>
                ))}
              </div>
            ) : null}

            {headquarters ? (
              <div className="mt-6 overflow-hidden rounded-2xl border border-ice-200">
                <iframe
                  title="LuxeEstate Africa headquarters location"
                  className="h-72 w-full"
                  loading="lazy"
                  src={`https://www.google.com/maps?q=${headquarters.lat},${headquarters.lng}&z=15&output=embed`}
                />
              </div>
            ) : null}
          </div>

          <div className="rounded-3xl border border-ice-200 bg-white p-6 md:p-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-950">Send us a message</h2>
            <p className="mt-1 mb-6 text-sm text-slate-muted">We typically respond within one business day.</p>
            <ContactForm />
          </div>
        </Container>
      </Section>

      {offices.length > 1 ? (
        <Section className="bg-ice-50/60">
          <Container>
            <h2 className="mb-6 font-serif text-2xl font-semibold text-navy-950">Our Offices</h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {offices.map((office) => (
                <div key={office.id} className="rounded-2xl border border-ice-200 bg-white p-6">
                  <div className="mb-3 flex items-center gap-2 text-brand-600">
                    <Building2 size={18} />
                    <p className="font-semibold text-navy-950">{office.name}</p>
                  </div>
                  <p className="text-sm text-slate-muted">{office.addressLine}, {office.city}</p>
                  <p className="mt-2 text-sm text-slate-muted">{office.phone}</p>
                  <p className="text-sm text-slate-muted">{office.email}</p>
                </div>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <Section>
        <Container>
          <h2 className="mb-6 font-serif text-2xl font-semibold text-navy-950">Department Contacts</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {departments.map((dept) => (
              <div key={dept.id} className="rounded-2xl border border-ice-200 bg-white p-6">
                <p className="font-semibold text-navy-950">{dept.department}</p>
                {dept.description ? <p className="mt-1 text-sm text-slate-muted">{dept.description}</p> : null}
                <a href={`mailto:${dept.email}`} className="mt-3 flex items-center gap-2 text-sm font-medium text-brand-600 hover:underline">
                  <Mail size={14} /> {dept.email}
                </a>
                <a href={`tel:${dept.phone}`} className="mt-1 flex items-center gap-2 text-sm font-medium text-brand-600 hover:underline">
                  <Phone size={14} /> {dept.phone}
                </a>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {faqs.length > 0 ? (
        <Section className="bg-ice-50/60">
          <Container>
            <h2 className="mb-6 font-serif text-2xl font-semibold text-navy-950">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {faqs.slice(0, 5).map((faq) => (
                <details key={faq.id} className="group rounded-xl border border-ice-200 bg-white p-4">
                  <summary className="cursor-pointer list-none font-semibold text-navy-950 marker:content-none">
                    {faq.question}
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed text-slate-muted">{faq.answer}</p>
                </details>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
