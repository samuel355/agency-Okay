"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Scale } from "lucide-react";
import { toggleComparison } from "@/lib/actions/comparisons";
import { cn } from "@/lib/utils";

export function CompareButton({
  propertyId,
  landId,
  initialComparing,
  path
}: {
  propertyId?: string;
  landId?: string;
  initialComparing: boolean;
  path: string;
}) {
  const [comparing, setComparing] = useState(initialComparing);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleClick = () => {
    setError(null);
    startTransition(async () => {
      const result = await toggleComparison({ propertyId, landId, path });
      if (result.status === "unauthenticated") {
        router.push(`/login?callbackUrl=${encodeURIComponent(path)}`);
        return;
      }
      if (result.message) {
        setError(result.message);
        return;
      }
      setComparing(result.status === "added");
    });
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleClick}
        disabled={isPending}
        aria-pressed={comparing}
        className={cn(
          "flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors disabled:opacity-60",
          comparing ? "border-brand-300 bg-ice-100 text-brand-700" : "border-ice-200 text-navy-950 hover:bg-ice-50"
        )}
      >
        <Scale size={16} />
        {comparing ? "In Comparison" : "Compare"}
      </button>
      {error ? <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p> : null}
    </div>
  );
}
