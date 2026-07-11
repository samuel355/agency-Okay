"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/Skeleton";
import type { MapListingMarker } from "./ListingsMapViewInner";

const ListingsMapViewInner = dynamic(
  () => import("./ListingsMapViewInner").then((mod) => mod.ListingsMapViewInner),
  { ssr: false, loading: () => <Skeleton className="h-full w-full rounded-none" /> }
);

export function ListingsMapView({ markers }: { markers: MapListingMarker[] }) {
  return <ListingsMapViewInner markers={markers} />;
}
