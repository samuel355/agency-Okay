const EARTH_RADIUS_METERS = 6378137;

export interface LatLng {
  lat: number;
  lng: number;
}

/**
 * Approximates polygon area in square meters using an equirectangular projection
 * centered on the polygon's mean latitude. Accurate enough for plot-sized parcels.
 */
export function calculatePolygonAreaSqm(points: LatLng[]): number {
  if (points.length < 3) return 0;

  const meanLat = (points.reduce((sum, p) => sum + p.lat, 0) / points.length) * (Math.PI / 180);
  const metersPerDegLat = (Math.PI / 180) * EARTH_RADIUS_METERS;
  const metersPerDegLng = (Math.PI / 180) * EARTH_RADIUS_METERS * Math.cos(meanLat);

  const projected = points.map((p) => ({
    x: p.lng * metersPerDegLng,
    y: p.lat * metersPerDegLat
  }));

  let area = 0;
  for (let i = 0; i < projected.length; i++) {
    const current = projected[i];
    const next = projected[(i + 1) % projected.length];
    area += current.x * next.y - next.x * current.y;
  }

  return Math.abs(area / 2);
}

export function sqmToAcres(sqm: number): number {
  return sqm / 4046.8564224;
}

export function getPolygonCenter(points: LatLng[]): LatLng {
  const lat = points.reduce((sum, p) => sum + p.lat, 0) / points.length;
  const lng = points.reduce((sum, p) => sum + p.lng, 0) / points.length;
  return { lat, lng };
}

export function getBounds(points: LatLng[]): [[number, number], [number, number]] {
  const lats = points.map((p) => p.lat);
  const lngs = points.map((p) => p.lng);
  return [
    [Math.min(...lats), Math.min(...lngs)],
    [Math.max(...lats), Math.max(...lngs)]
  ];
}
