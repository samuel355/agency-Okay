"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/Skeleton";
import type { LatLng } from "@/lib/geo";

const LandPolygonMapInner = dynamic(() => import("./LandPolygonMapInner").then((mod) => mod.LandPolygonMapInner), {
  ssr: false,
  loading: () => <Skeleton className="h-full w-full rounded-none" />
});

export function LandPolygonMap({ points }: { points: LatLng[] }) {
  return <LandPolygonMapInner points={points} />;
}
