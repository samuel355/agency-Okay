import Link from "next/link";
import { Building2, ChevronDown, Scale } from "lucide-react";
import { getOptionalSession } from "@/lib/auth/guards";
import { getServices } from "@/lib/data/services";
import { ButtonLink } from "@/components/ui/Button";
import { MobileNav, type NavLink } from "./MobileNav";

export async function SiteHeader() {
  const [session, services] = await Promise.all([getOptionalSession(), getServices()]);

  const navLinks: NavLink[] = [
    { label: "Properties", href: "/properties" },
    { label: "Lands", href: "/lands" },
    {
      label: "Services",
      href: "/services",
      children: services.map((service) => ({ label: service.title, href: `/services/${service.slug}` }))
    },
    { label: "About", href: "/about" },
    { label: "Team", href: "/team" },
    { label: "Insights", href: "/news" },
    { label: "Contact", href: "/contact" }
  ];

  const dashboardHref =
    session?.role === "ADMIN" ? "/dashboard/admin" : session?.role === "AGENT" ? "/dashboard/agent" : "/dashboard/customer";

  return (
    <header className="sticky top-0 z-40 border-b border-ice-200 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1220px] items-center justify-between gap-6 px-6 py-3.5">
        <Link href="/" className="flex items-center gap-2 font-bold text-navy-950" aria-label="LuxeEstate Africa home">
          <Building2 size={26} className="text-brand-600" />
          <span className="text-lg">LuxeEstate</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.label} className="group relative">
                <Link
                  href={link.href}
                  className="flex items-center gap-1 rounded-full px-4 py-2.5 text-sm font-medium text-navy-950/80 transition-colors hover:bg-ice-100 hover:text-brand-700"
                >
                  {link.label}
                  <ChevronDown size={14} />
                </Link>
                <div className="invisible absolute left-0 top-full z-50 w-72 rounded-2xl border border-ice-200 bg-white p-2 opacity-0 shadow-[0_28px_80px_rgba(15,76,129,0.14)] transition-all duration-150 group-hover:visible group-hover:opacity-100">
                  {link.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block rounded-xl px-3 py-2.5 text-sm font-medium text-navy-950/80 hover:bg-ice-50 hover:text-brand-700"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-2.5 text-sm font-medium text-navy-950/80 transition-colors hover:bg-ice-100 hover:text-brand-700"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {session ? (
            <Link
              href="/compare"
              aria-label="Compare listings"
              className="flex h-9 w-9 items-center justify-center rounded-full text-navy-950/80 hover:bg-ice-100 hover:text-brand-700"
            >
              <Scale size={18} />
            </Link>
          ) : null}
          <ButtonLink href={dashboardHref} variant="ghost" size="sm">
            {session ? "My Dashboard" : "Sign In"}
          </ButtonLink>
          <ButtonLink href="/contact" size="sm">
            Request Consultation
          </ButtonLink>
        </div>

        <MobileNav links={navLinks} isAuthenticated={Boolean(session)} />
      </div>
    </header>
  );
}
