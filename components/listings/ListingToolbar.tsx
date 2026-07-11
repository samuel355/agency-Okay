import Link from "next/link";
import { LayoutGrid, List, Map as MapIcon } from "lucide-react";
import { buildQueryString, cn } from "@/lib/utils";

export function ListingToolbar({
  total,
  view,
  sort,
  sortOptions,
  searchParams
}: {
  total: number;
  view: string;
  sort: string;
  sortOptions: { value: string; label: string }[];
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const views = [
    { value: "grid", icon: LayoutGrid, label: "Grid" },
    { value: "list", icon: List, label: "List" },
    { value: "map", icon: MapIcon, label: "Map" }
  ];

  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-slate-muted">
        <span className="font-semibold text-navy-950">{total}</span> {total === 1 ? "result" : "results"} found
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1.5">
          {sortOptions.map((option) => (
            <Link
              key={option.value}
              href={buildQueryString(searchParams, { sort: option.value === "newest" ? undefined : option.value, page: undefined })}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-semibold",
                sort === option.value ? "bg-brand-600 text-white" : "border border-ice-200 text-slate-muted hover:bg-ice-50"
              )}
            >
              {option.label}
            </Link>
          ))}
        </div>

        <div className="flex overflow-hidden rounded-xl border border-ice-200">
          {views.map((v) => (
            <Link
              key={v.value}
              href={buildQueryString(searchParams, { view: v.value === "grid" ? undefined : v.value })}
              aria-label={`${v.label} view`}
              className={cn(
                "flex h-9 w-9 items-center justify-center",
                view === v.value ? "bg-brand-600 text-white" : "bg-white text-navy-950 hover:bg-ice-50"
              )}
            >
              <v.icon size={16} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
