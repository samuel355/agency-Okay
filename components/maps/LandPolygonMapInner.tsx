"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Polygon, CircleMarker, Tooltip, useMap } from "react-leaflet";
import type { LatLngBoundsExpression, LatLngTuple } from "leaflet";
import { ensureLeafletIconsFixed } from "./leaflet-icon-fix";
import { MapStyleToggle } from "./MapStyleToggle";
import { mapProvider, type MapStyle } from "@/lib/map/provider";
import { getBounds, getPolygonCenter, type LatLng } from "@/lib/geo";

function FitBounds({ bounds }: { bounds: LatLngBoundsExpression }) {
  const map = useMap();
  useEffect(() => {
    map.fitBounds(bounds, { padding: [32, 32] });
  }, [map, bounds]);
  return null;
}

export function LandPolygonMapInner({ points }: { points: LatLng[] }) {
  const [style, setStyle] = useState<MapStyle>("standard");
  ensureLeafletIconsFixed();

  const positions: LatLngTuple[] = points.map((p) => [p.lat, p.lng]);
  const bounds = getBounds(points);
  const center = getPolygonCenter(points);
  const tiles = mapProvider[style];

  return (
    <div className="relative h-full w-full">
      <MapContainer
        center={[center.lat, center.lng]}
        zoom={mapProvider.defaultZoom}
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <TileLayer url={tiles.url} attribution={tiles.attribution} />
        <Polygon
          positions={positions}
          pathOptions={{ color: "#0b4a8f", fillColor: "#2563eb", fillOpacity: 0.35, weight: 3 }}
        />
        {points.map((point, index) => (
          <CircleMarker
            key={index}
            center={[point.lat, point.lng]}
            radius={6}
            pathOptions={{ color: "#0b4a8f", fillColor: "#ffffff", fillOpacity: 1, weight: 2 }}
          >
            <Tooltip direction="top" offset={[0, -6]}>
              Point {index + 1}: {point.lat.toFixed(5)}, {point.lng.toFixed(5)}
            </Tooltip>
          </CircleMarker>
        ))}
        <FitBounds bounds={bounds} />
      </MapContainer>
      <MapStyleToggle style={style} onChange={setStyle} />
    </div>
  );
}
