"use client";

import { useState, useTransition } from "react";
import { Loader2, Trash2 } from "lucide-react";

export function DeleteButton({ action, label = "Delete", confirmMessage = "Are you sure? This cannot be undone." }: { action: () => Promise<void>; label?: string; confirmMessage?: string }) {
  const [confirming, setConfirming] = useState(false);
  const [isPending, startTransition] = useTransition();

  if (confirming) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-muted">{confirmMessage}</span>
        <button
          type="button"
          disabled={isPending}
          onClick={() => startTransition(action)}
          className="rounded-lg bg-red-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-60"
        >
          {isPending ? <Loader2 size={12} className="animate-spin" /> : "Confirm"}
        </button>
        <button type="button" onClick={() => setConfirming(false)} className="text-xs font-semibold text-slate-muted hover:text-navy-950">
          Cancel
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setConfirming(true)}
      className="flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:underline"
    >
      <Trash2 size={13} /> {label}
    </button>
  );
}
