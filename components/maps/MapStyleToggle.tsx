"use client";

import { Layers } from "lucide-react";
import type { MapStyle } from "@/lib/map/provider";

export function MapStyleToggle({ style, onChange }: { style: MapStyle; onChange: (style: MapStyle) => void }) {
  return (
    <div className="absolute right-3 top-3 z-[1000] flex overflow-hidden rounded-xl border border-ice-200 bg-white shadow-md">
      {(["standard", "satellite"] as const).map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={
            style === option
              ? "flex items-center gap-1.5 bg-brand-600 px-3 py-2 text-xs font-semibold text-white"
              : "flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-navy-950 hover:bg-ice-50"
          }
          aria-pressed={style === option}
        >
          <Layers size={13} />
          {option === "standard" ? "Map" : "Satellite"}
        </button>
      ))}
    </div>
  );
}
