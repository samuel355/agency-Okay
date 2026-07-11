import Link from "next/link";
import { Compass, Home, Search } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-gradient-to-b from-white via-ice-50 to-ice-100 px-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-[0_18px_52px_rgba(15,76,129,0.08)]">
        <Compass size={30} />
      </div>
      <div>
        <p className="text-sm font-bold uppercase tracking-widest text-sky-600">404 error</p>
        <h1 className="mt-2 text-4xl font-bold text-navy-950 md:text-5xl">This address doesn&apos;t exist</h1>
        <p className="mx-auto mt-3 max-w-md text-slate-muted">
          The page you&apos;re looking for may have been moved, sold, or never existed. Let&apos;s get you back on track.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">
          <Home size={18} /> Back to Home
        </ButtonLink>
        <ButtonLink href="/properties" variant="secondary">
          <Search size={18} /> Browse Properties
        </ButtonLink>
      </div>
      <Link href="/contact" className="text-sm font-semibold text-brand-600 hover:underline">
        Need help? Contact us
      </Link>
    </div>
  );
}
