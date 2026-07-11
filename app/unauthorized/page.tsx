import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Access Denied | LuxeEstate Africa"
};

export default function UnauthorizedPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-ice-50 px-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-red-600 shadow-[0_18px_52px_rgba(15,76,129,0.08)]">
        <ShieldAlert size={30} />
      </div>
      <div>
        <h1 className="text-3xl font-bold text-navy-950">You don&apos;t have access to this page</h1>
        <p className="mt-3 max-w-md text-slate-muted">
          Your account doesn&apos;t have permission to view this dashboard. If you believe this is a mistake, contact your
          administrator.
        </p>
      </div>
      <div className="flex gap-3">
        <ButtonLink href="/" variant="secondary">
          Back to Home
        </ButtonLink>
        <ButtonLink href="/login">Sign in with another account</ButtonLink>
      </div>
      <Link href="/contact" className="text-sm font-semibold text-brand-600 hover:underline">
        Contact support
      </Link>
    </div>
  );
}
