"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";
import { ensureLeafletIconsFixed } from "./leaflet-icon-fix";
import { MapStyleToggle } from "./MapStyleToggle";
import { mapProvider, type MapStyle } from "@/lib/map/provider";
import { formatGHS } from "@/lib/utils";

export interface MapListingMarker {
  id: string;
  lat: number;
  lng: number;
  title: string;
  price: number;
  href: string;
  coverImage?: string;
}

export function ListingsMapViewInner({ markers }: { markers: MapListingMarker[] }) {
  const [style, setStyle] = useState<MapStyle>("standard");
  ensureLeafletIconsFixed();

  const center =
    markers.length > 0
      ? { lat: markers.reduce((s, m) => s + m.lat, 0) / markers.length, lng: markers.reduce((s, m) => s + m.lng, 0) / markers.length }
      : mapProvider.defaultCenter;

  const tiles = mapProvider[style];

  return (
    <div className="relative h-full w-full">
      <MapContainer center={[center.lat, center.lng]} zoom={mapProvider.defaultZoom} className="h-full w-full">
        <TileLayer url={tiles.url} attribution={tiles.attribution} />
        <MarkerClusterGroup chunkedLoading>
          {markers.map((marker) => (
            <Marker key={marker.id} position={[marker.lat, marker.lng]}>
              <Popup minWidth={220}>
                <div className="space-y-2">
                  {marker.coverImage ? (
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
                      <Image src={marker.coverImage} alt={marker.title} fill sizes="220px" className="object-cover" />
                    </div>
                  ) : null}
                  <p className="text-sm font-semibold text-navy-950">{marker.title}</p>
                  <p className="text-sm font-bold text-brand-600">{formatGHS(marker.price)}</p>
                  <Link href={marker.href} className="text-xs font-semibold text-brand-600 hover:underline">
                    View Details →
                  </Link>
                </div>
              </Popup>
            </Marker>
          ))}
        </MarkerClusterGroup>
      </MapContainer>
      <MapStyleToggle style={style} onChange={setStyle} />
    </div>
  );
}
