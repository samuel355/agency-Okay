"use client";

import { useTransition } from "react";
import { Loader2 } from "lucide-react";

export function InlineStatusSelect({
  value,
  options,
  onChange
}: {
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => Promise<void>;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <div className="flex items-center gap-2">
      <select
        defaultValue={value}
        disabled={isPending}
        onChange={(e) => startTransition(() => onChange(e.target.value))}
        className="rounded-lg border border-ice-200 bg-white px-2 py-1.5 text-xs font-semibold text-navy-950 outline-none focus:border-brand-500 disabled:opacity-60"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
      {isPending ? <Loader2 size={13} className="animate-spin text-brand-600" /> : null}
    </div>
  );
}
