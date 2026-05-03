import { AppShell } from "@/components/layout/AppShell";
import { LiveMap } from "@/components/map/LiveMap";
import { useGeo } from "@/hooks/useGeo";
import { Button } from "@/components/ui/button";
import { Copy, Volume2, MapPin } from "lucide-react";
import { speak } from "@/utils/speak";
import { formatTime } from "@/utils/formatters";
import { toast } from "sonner";

export default function Location() {
  const { position, placeName, error, history } = useGeo(true);
  const center: [number, number] = position ? [position.lat, position.lng] : [40.7128, -74.006];
  const accuracyLabel = !position ? "—" : position.accuracy < 30 ? "High" : position.accuracy < 100 ? "Medium" : "Low";
  return (
    <AppShell>
      <div className="md:pl-44">
        <header className="mb-6 flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="font-display text-3xl font-bold flex items-center gap-2"><MapPin className="h-7 w-7 text-primary" /> Live location</h1>
            <p className="text-muted-foreground">Real-time tracking with reverse geocoding.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => {
              if (!position) return;
              const url = `https://maps.google.com/?q=${position.lat},${position.lng}`;
              navigator.clipboard.writeText(url); toast.success("Location link copied");
            }}><Copy className="h-4 w-4 mr-2" /> Share</Button>
            <Button onClick={() => placeName && speak(`You are near ${placeName}`)} className="bg-gradient-patient text-primary-foreground">
              <Volume2 className="h-4 w-4 mr-2" /> Speak location
            </Button>
          </div>
        </header>

        <div className="rounded-3xl glass shadow-card p-4">
          <div className="rounded-2xl bg-card border border-border p-4 mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs text-muted-foreground">You are near</div>
              <div className="font-semibold text-lg">{placeName || (error ? "Location unavailable" : "Locating…")}</div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="rounded-full bg-primary/10 text-primary px-3 py-1 font-semibold">Accuracy: {accuracyLabel}</span>
              {position && <span className="text-muted-foreground">{position.lat.toFixed(5)}, {position.lng.toFixed(5)}</span>}
            </div>
          </div>
          <div className="h-[420px]">
            <LiveMap center={center} markers={position ? [{ position: center, label: placeName }] : []} />
          </div>
        </div>

        <div className="mt-6 rounded-3xl glass shadow-card p-6">
          <h3 className="font-display text-lg font-semibold mb-3">Recent positions</h3>
          {history.length === 0 ? <p className="text-sm text-muted-foreground">Move around to build a location history.</p> : (
            <ul className="space-y-2 max-h-80 overflow-auto pr-1">
              {[...history].reverse().slice(0, 10).map((h, i) => (
                <li key={i} className="rounded-2xl bg-card border border-border p-3 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-medium line-clamp-1">{h.placeName || "Unknown place"}</div>
                    <div className="text-xs text-muted-foreground">{formatTime(h.timestamp)} • {h.lat.toFixed(4)}, {h.lng.toFixed(4)}</div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </AppShell>
  );
}
