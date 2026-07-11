"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export interface NavLink {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export function MobileNav({ links, isAuthenticated }: { links: NavLink[]; isAuthenticated: boolean }) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-ice-200 text-navy-950"
      >
        <Menu size={20} />
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 bg-white">
          <div className="flex items-center justify-between border-b border-ice-200 px-6 py-4">
            <span className="font-bold text-navy-950">Menu</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-ice-200 text-navy-950"
            >
              <X size={20} />
            </button>
          </div>
          <nav className="flex flex-col gap-1 overflow-y-auto p-6" aria-label="Mobile navigation">
            {links.map((link) =>
              link.children ? (
                <div key={link.label} className="border-b border-ice-100 py-1">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between py-3 text-left text-base font-semibold text-navy-950"
                    onClick={() => setExpanded(expanded === link.label ? null : link.label)}
                    aria-expanded={expanded === link.label}
                  >
                    {link.label}
                    <ChevronDown size={18} className={expanded === link.label ? "rotate-180 transition-transform" : "transition-transform"} />
                  </button>
                  {expanded === link.label ? (
                    <div className="flex flex-col gap-1 pb-3 pl-3">
                      {link.children.map((child) => (
                        <Link key={child.href} href={child.href} onClick={() => setOpen(false)} className="py-2 text-sm text-slate-muted">
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-ice-100 py-3 text-base font-semibold text-navy-950"
                >
                  {link.label}
                </Link>
              )
            )}
            <div className="mt-6 flex flex-col gap-3">
              <ButtonLink href={isAuthenticated ? "/dashboard/customer" : "/login"} variant="secondary" onClick={() => setOpen(false)}>
                {isAuthenticated ? "My Dashboard" : "Sign In"}
              </ButtonLink>
              <ButtonLink href="/contact" onClick={() => setOpen(false)}>
                Request Consultation
              </ButtonLink>
            </div>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
