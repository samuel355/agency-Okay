"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/Skeleton";

const SingleLocationMapInner = dynamic(
  () => import("./SingleLocationMapInner").then((mod) => mod.SingleLocationMapInner),
  { ssr: false, loading: () => <Skeleton className="h-full w-full rounded-none" /> }
);

export function SingleLocationMap({ lat, lng, label }: { lat: number; lng: number; label: string }) {
  return <SingleLocationMapInner lat={lat} lng={lng} label={label} />;
}
