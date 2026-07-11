import type { ReactNode } from "react";
import { SearchX } from "lucide-react";

export function EmptyState({
  icon,
  title,
  description,
  action
}: {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-ice-200 bg-ice-50/50 px-6 py-20 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-sm">
        {icon ?? <SearchX size={26} />}
      </div>
      <div>
        <h3 className="text-lg font-semibold text-navy-950">{title}</h3>
        {description ? <p className="mt-1.5 max-w-md text-sm text-slate-muted">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}
