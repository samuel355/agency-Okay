"use client";

import { useTransition } from "react";
import { X } from "lucide-react";
import { removeComparisonItem } from "@/lib/actions/comparisons";

export function RemoveComparisonButton({ itemId }: { itemId: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={() => startTransition(() => removeComparisonItem(itemId))}
      className="flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:underline disabled:opacity-60"
    >
      <X size={13} /> Remove
    </button>
  );
}
