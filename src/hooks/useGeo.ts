import { useEffect, useRef, useState } from "react";
import type { LocationPoint } from "@/types";

export function useGeo(active: boolean) {
  const [position, setPosition] = useState<{ lat: number; lng: number; accuracy: number } | null>(null);
  const [placeName, setPlaceName] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<LocationPoint[]>(() => {
    try { return JSON.parse(localStorage.getItem("deafAider_location_history") || "[]"); }
    catch { return []; }
  });
  const watchRef = useRef<number | null>(null);

  useEffect(() => {
    localStorage.setItem("deafAider_location_history", JSON.stringify(history.slice(-50)));
  }, [history]);

  useEffect(() => {
    if (!active || !navigator.geolocation) return;
    const id = navigator.geolocation.watchPosition(
      async (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        setPosition({ lat: latitude, lng: longitude, accuracy });
        setError(null);
        try {
          const r = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`);
          const j = await r.json();
          const name = j.display_name || "";
          setPlaceName(name);
          setHistory((h) => [...h.slice(-49), { timestamp: Date.now(), lat: latitude, lng: longitude, placeName: name, accuracy }]);
        } catch {}
      },
      (e) => setError(e.message),
      { enableHighAccuracy: true, maximumAge: 10000, timeout: 15000 }
    );
    watchRef.current = id;
    return () => { if (watchRef.current !== null) navigator.geolocation.clearWatch(watchRef.current); };
  }, [active]);

  return { position, placeName, error, history };
}
