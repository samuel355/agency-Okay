import Link from "next/link";
import { Building2, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { getSiteSettings } from "@/lib/data/site";
import { getServices } from "@/lib/data/services";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

export async function SiteFooter() {
  const [settings, services] = await Promise.all([getSiteSettings(), getServices()]);

  const quickLinks = [
    { label: "About Us", href: "/about" },
    { label: "Our Team", href: "/team" },
    { label: "Careers", href: "/careers" },
    { label: "Insights", href: "/news" },
    { label: "FAQs", href: "/faq" },
    { label: "Contact Us", href: "/contact" }
  ];

  const listingLinks = [
    { label: "Properties for Sale", href: "/properties?listingType=SALE" },
    { label: "Properties for Rent", href: "/properties?listingType=RENT" },
    { label: "Land for Sale", href: "/lands" },
    { label: "Featured Listings", href: "/properties?featured=true" }
  ];

  const socialLinks = [
    { icon: Facebook, href: settings.facebookUrl, label: "Facebook" },
    { icon: Twitter, href: settings.twitterUrl, label: "Twitter" },
    { icon: Instagram, href: settings.instagramUrl, label: "Instagram" },
    { icon: Linkedin, href: settings.linkedinUrl, label: "LinkedIn" }
  ].filter((social) => Boolean(social.href));

  return (
    <footer className="bg-gradient-to-br from-navy-950 via-brand-700 to-sky-500 text-white">
      <div className="mx-auto max-w-[1220px] px-6 py-16">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-bold">
              <Building2 size={26} />
              <span className="text-lg">{settings.companyName}</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-white/70">{settings.tagline}</p>
            <div className="mt-6 space-y-2.5 text-sm text-white/80">
              <p className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0" /> {settings.addressLine}, {settings.city}
              </p>
              <p className="flex items-center gap-2">
                <Phone size={16} className="shrink-0" /> {settings.phone}
              </p>
              <p className="flex items-center gap-2">
                <Mail size={16} className="shrink-0" /> {settings.email}
              </p>
            </div>
            {socialLinks.length > 0 ? (
              <div className="mt-6 flex gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href ?? "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white/10"
                  >
                    <social.icon size={16} />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-white/60">Company</h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/80 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-white/60">Services</h3>
            <ul className="space-y-2.5 text-sm">
              {services.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="text-white/80 hover:text-white">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-white/60">Listings</h3>
            <ul className="space-y-2.5 text-sm">
              {listingLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/80 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 py-10 md:grid-cols-2 md:items-center">
          <div>
            <h3 className="text-lg font-bold">Stay ahead of the market</h3>
            <p className="mt-1 text-sm text-white/70">Monthly insights on listings, land, and investment trends across Ghana.</p>
          </div>
          <NewsletterForm />
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/60 md:flex-row">
          <p>© {new Date().getFullYear()} {settings.companyName}. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
