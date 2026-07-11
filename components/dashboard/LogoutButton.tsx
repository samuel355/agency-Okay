"use client";

import { useTransition } from "react";
import { LogOut } from "lucide-react";
import { logoutAction } from "@/lib/actions/auth";

export function LogoutButton() {
  const [isPending, startTransition] = useTransition();
  return (
    <button
      type="button"
      disabled={isPending}
      onClick={() => startTransition(() => logoutAction())}
      className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-slate-muted transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-60"
    >
      <LogOut size={16} />
      {isPending ? "Signing out..." : "Sign out"}
    </button>
  );
}
