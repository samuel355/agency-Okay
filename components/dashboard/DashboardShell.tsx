import Link from "next/link";
import type { ReactNode } from "react";
import { Building2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { LogoutButton } from "./LogoutButton";

export interface DashboardNavItem {
  label: string;
  href: string;
  icon: ReactNode;
}

export function DashboardShell({
  title,
  navItems,
  activeHref,
  user,
  children
}: {
  title: string;
  navItems: DashboardNavItem[];
  activeHref: string;
  user: { name: string; email: string; role: string };
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-ice-50/60">
      <div className="flex">
        <aside className="sticky top-0 hidden h-screen w-64 flex-col border-r border-ice-200 bg-white px-4 py-6 lg:flex">
          <Link href="/" className="mb-8 flex items-center gap-2 px-2 font-bold text-navy-950">
            <Building2 size={24} className="text-brand-600" />
            <span>LuxeEstate</span>
          </Link>
          <p className="mb-3 px-2 text-xs font-bold uppercase tracking-widest text-slate-muted">{title}</p>
          <nav className="flex flex-1 flex-col gap-1">
            {navItems.map((item) => {
              const isActive = item.href === activeHref;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive ? "bg-ice-100 text-brand-700" : "text-slate-muted hover:bg-ice-50 hover:text-navy-950"
                  )}
                >
                  {item.icon}
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-auto border-t border-ice-200 pt-4">
            <div className="mb-2 px-2">
              <p className="truncate text-sm font-semibold text-navy-950">{user.name}</p>
              <p className="truncate text-xs text-slate-muted">{user.email}</p>
            </div>
            <LogoutButton />
          </div>
        </aside>

        <div className="flex min-h-screen flex-1 flex-col">
          <header className="sticky top-0 z-10 flex items-center justify-between border-b border-ice-200 bg-white/90 px-6 py-4 backdrop-blur lg:hidden">
            <Link href="/" className="flex items-center gap-2 font-bold text-navy-950">
              <Building2 size={22} className="text-brand-600" />
              <span>LuxeEstate</span>
            </Link>
            <LogoutButton />
          </header>
          <main className="flex-1 px-6 py-8 md:px-10">{children}</main>
        </div>
      </div>
    </div>
  );
}
