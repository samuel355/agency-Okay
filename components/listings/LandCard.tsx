import Image from "next/image";
import Link from "next/link";
import { MapPin, Ruler, FileCheck2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { FavoriteButton } from "@/components/listings/FavoriteButton";
import { formatGHS } from "@/lib/utils";
import { DOCUMENTATION_LABELS, STATUS_LABELS, STATUS_TONES, ZONING_LABELS } from "@/constants/listings";
import type { LandCardData } from "@/types/listings";

export function LandCard({
  land,
  isFavorited = false,
  listPath
}: {
  land: LandCardData;
  isFavorited?: boolean;
  listPath?: string;
}) {
  const cover = land.images.find((image) => image.isCover) ?? land.images[0];

  return (
    <article className="group overflow-hidden rounded-3xl border border-ice-200 bg-white shadow-[0_18px_52px_rgba(15,76,129,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_34px_86px_rgba(15,76,129,0.16)]">
      <Link href={`/lands/${land.slug}`} className="relative block aspect-[4/3] overflow-hidden">
        {cover ? (
          <Image
            src={cover.url}
            alt={cover.alt}
            fill
            sizes="(max-width: 900px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-ice-100 text-slate-muted">No image available</div>
        )}
        <div className="absolute left-3 top-3 flex gap-2">
          <Badge tone="dark">{ZONING_LABELS[land.zoningType]}</Badge>
          <Badge tone={STATUS_TONES[land.status]}>{STATUS_LABELS[land.status]}</Badge>
        </div>
        {listPath ? (
          <div className="absolute right-3 top-3">
            <FavoriteButton landId={land.id} initialFavorited={isFavorited} path={listPath} />
          </div>
        ) : null}
      </Link>
      <div className="p-6">
        <p className="text-xl font-bold text-brand-600">{formatGHS(Number(land.price))}</p>
        <h3 className="mt-1.5 line-clamp-1 text-lg font-semibold text-navy-950">
          <Link href={`/lands/${land.slug}`} className="hover:text-brand-700">
            {land.title}
          </Link>
        </h3>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-muted">
          <MapPin size={14} /> {land.location.name}, {land.location.city}
        </p>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-muted">
          {land.sizeAcres ? (
            <span className="flex items-center gap-1.5">
              <Ruler size={16} /> {land.sizeAcres} acres
            </span>
          ) : null}
          <span className="flex items-center gap-1.5">
            <FileCheck2 size={16} /> {DOCUMENTATION_LABELS[land.documentationStatus]}
          </span>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-ice-100 pt-4 text-xs font-semibold uppercase tracking-wide text-slate-muted">
          <span>{land.plotDimensions ?? "See survey plan"}</span>
          <Link href={`/lands/${land.slug}`} className="text-brand-600 hover:underline">
            View Details
          </Link>
        </div>
        {land.agent ? (
          <div className="mt-4 flex items-center gap-2.5 border-t border-ice-100 pt-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-sky-500 text-xs font-bold text-white">
              {land.agent.user.name
                .split(" ")
                .map((word) => word[0])
                .slice(0, 2)
                .join("")}
            </div>
            <p className="text-xs font-medium text-slate-muted">
              Listed by <span className="text-navy-950">{land.agent.user.name}</span>
            </p>
          </div>
        ) : null}
      </div>
    </article>
  );
}
