"use client";

import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { ensureLeafletIconsFixed } from "./leaflet-icon-fix";
import { MapStyleToggle } from "./MapStyleToggle";
import { mapProvider, type MapStyle } from "@/lib/map/provider";

export function SingleLocationMapInner({ lat, lng, label }: { lat: number; lng: number; label: string }) {
  const [style, setStyle] = useState<MapStyle>("standard");
  ensureLeafletIconsFixed();
  const tiles = mapProvider[style];

  return (
    <div className="relative h-full w-full">
      <MapContainer center={[lat, lng]} zoom={15} scrollWheelZoom={false} className="h-full w-full">
        <TileLayer url={tiles.url} attribution={tiles.attribution} />
        <Marker position={[lat, lng]}>
          <Popup>{label}</Popup>
        </Marker>
      </MapContainer>
      <MapStyleToggle style={style} onChange={setStyle} />
    </div>
  );
}
