"use client";

import { useState } from "react";
import { Search, ArrowRight } from "lucide-react";
import { Select } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export function HeroSearch() {
  const [category, setCategory] = useState<"properties" | "lands">("properties");

  return (
    <form
      action={`/${category}`}
      method="GET"
      className="w-full max-w-[980px] rounded-3xl border border-white/70 bg-white/95 p-3 shadow-[0_30px_90px_rgba(6,30,63,0.28)] backdrop-blur"
      aria-label="Property and land search"
    >
      <div className="mb-2.5 flex gap-1.5 px-1">
        {(["properties", "lands"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setCategory(tab)}
            className={
              category === tab
                ? "rounded-full bg-brand-600 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-white"
                : "rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-slate-muted hover:bg-ice-100"
            }
            aria-pressed={category === tab}
          >
            {tab === "properties" ? "Buy or Rent" : "Land & Plots"}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_220px_auto]">
        <label className="relative flex items-center">
          <Search size={18} className="pointer-events-none absolute left-3.5 text-slate-muted" />
          <input
            type="text"
            name="q"
            placeholder="Search by city, neighbourhood, or listing title..."
            className="h-12 w-full rounded-xl border border-ice-200 bg-ice-50/60 pl-10 pr-3.5 text-sm text-navy-950 outline-none placeholder:text-slate-muted/70 focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20"
          />
        </label>
        <Select name="location" defaultValue="" className="h-12">
          <option value="">All Locations</option>
          <option value="east-legon-accra">East Legon, Accra</option>
          <option value="cantonments-accra">Cantonments, Accra</option>
          <option value="airport-residential-accra">Airport Residential, Accra</option>
          <option value="spintex-accra">Spintex, Accra</option>
          <option value="ridge-kumasi">Ridge, Kumasi</option>
          <option value="airport-ridge-takoradi">Airport Ridge, Takoradi</option>
        </Select>
        <Button type="submit" size="lg" className="md:px-8">
          Search <ArrowRight size={18} />
        </Button>
      </div>
    </form>
  );
}
