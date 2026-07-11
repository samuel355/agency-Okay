import Link from "next/link";
import Image from "next/image";
import { Building2, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";

export function AuthShell({
  title,
  subtitle,
  children
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      <div className="relative hidden overflow-hidden lg:block">
        <Image
          src="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1400&q=85"
          alt="Premium residential estate in Accra, Ghana"
          fill
          priority
          sizes="50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950/90 via-brand-700/60 to-sky-500/20" />
        <div className="relative flex h-full flex-col justify-between p-12 text-white">
          <Link href="/" className="inline-flex items-center gap-2 font-bold">
            <Building2 size={28} />
            <span className="text-lg">LuxeEstate Africa</span>
          </Link>
          <div className="max-w-md">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest backdrop-blur">
              <ShieldCheck size={14} /> Trusted since 2010
            </div>
            <h2 className="text-3xl font-bold leading-tight">Where Dreams Find Their Address</h2>
            <p className="mt-3 text-white/80">
              Access your dashboard to manage favourites, track enquiries, and stay close to every step of your property journey.
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md">
          <Link href="/" className="mb-8 inline-flex items-center gap-2 font-bold text-navy-950 lg:hidden">
            <Building2 size={26} className="text-brand-600" />
            <span>LuxeEstate Africa</span>
          </Link>
          <h1 className="text-2xl font-bold text-navy-950">{title}</h1>
          <p className="mt-2 mb-8 text-sm text-slate-muted">{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
