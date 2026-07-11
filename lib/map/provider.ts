/**
 * Map tile provider configuration. Swap this file's contents to change providers
 * (e.g. to Mapbox) without touching any map component logic.
 */
export const mapProvider = {
  standard: {
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  },
  satellite: {
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution: "Tiles &copy; Esri — Source: Esri, Maxar, Earthstar Geographics"
  },
  defaultCenter: { lat: 5.6037, lng: -0.187 }, // Accra, Ghana
  defaultZoom: 13
};

export type MapStyle = "standard" | "satellite";
