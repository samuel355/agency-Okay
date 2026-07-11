import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { buildQueryString } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function Pagination({
  page,
  totalPages,
  searchParams
}: {
  page: number;
  totalPages: number;
  searchParams: Record<string, string | string[] | undefined>;
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1
  );

  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-1.5">
      <Link
        href={buildQueryString(searchParams, { page: page > 1 ? String(page - 1) : undefined })}
        aria-disabled={page <= 1}
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-xl border border-ice-200 text-navy-950",
          page <= 1 ? "pointer-events-none opacity-40" : "hover:bg-ice-50"
        )}
      >
        <ChevronLeft size={16} />
      </Link>

      {pages.map((p, index) => (
        <span key={p} className="flex items-center gap-1.5">
          {index > 0 && p - pages[index - 1] > 1 ? <span className="px-1 text-slate-muted">…</span> : null}
          <Link
            href={buildQueryString(searchParams, { page: p === 1 ? undefined : String(p) })}
            aria-current={p === page ? "page" : undefined}
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-xl text-sm font-semibold",
              p === page ? "bg-brand-600 text-white" : "border border-ice-200 text-navy-950 hover:bg-ice-50"
            )}
          >
            {p}
          </Link>
        </span>
      ))}

      <Link
        href={buildQueryString(searchParams, { page: page < totalPages ? String(page + 1) : undefined })}
        aria-disabled={page >= totalPages}
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-xl border border-ice-200 text-navy-950",
          page >= totalPages ? "pointer-events-none opacity-40" : "hover:bg-ice-50"
        )}
      >
        <ChevronRight size={16} />
      </Link>
    </nav>
  );
}
