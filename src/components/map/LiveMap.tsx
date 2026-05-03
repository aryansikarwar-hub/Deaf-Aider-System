import { useEffect, useRef } from "react";
import L from "leaflet";

interface Props {
  center: [number, number];
  zoom?: number;
  markers?: { position: [number, number]; label?: string }[];
  height?: string;
}
export const LiveMap = ({ center, zoom = 15, markers = [], height = "100%" }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!ref.current || mapRef.current) return;
    mapRef.current = L.map(ref.current, { zoomControl: true }).setView(center, zoom);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap",
    }).addTo(mapRef.current);
    layerRef.current = L.layerGroup().addTo(mapRef.current);
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;
    mapRef.current.setView(center, zoom);
  }, [center, zoom]);

  useEffect(() => {
    if (!layerRef.current) return;
    layerRef.current.clearLayers();
    markers.forEach((m) => {
      const icon = L.divIcon({
        className: "",
        html: `<div style="position:relative"><div style="width:18px;height:18px;border-radius:999px;background:hsl(158 60% 40%);border:3px solid white;box-shadow:0 0 0 4px hsl(158 60% 40% / 0.35)"></div></div>`,
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      });
      const marker = L.marker(m.position, { icon }).addTo(layerRef.current!);
      if (m.label) marker.bindPopup(m.label);
    });
  }, [markers]);

  return <div ref={ref} style={{ height, minHeight: 320, borderRadius: 16, overflow: "hidden" }} />;
};
