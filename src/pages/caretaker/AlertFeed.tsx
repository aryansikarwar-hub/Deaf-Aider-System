import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import type { AlertItem, AlertStatus, AlertType } from "@/types";
import { formatDateTime } from "@/utils/formatters";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Phone, ShieldAlert, MapPin, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

const TYPE_FILTERS: ({ k: AlertType | "all"; label: string })[] = [
  { k: "all", label: "All" }, { k: "sos", label: "SOS" }, { k: "location", label: "Location" }, { k: "message", label: "Messages" },
];

export default function AlertFeed() {
  const [alerts, setAlerts] = useLocalStorage<AlertItem[]>("deafAider_alerts", []);
  const [filter, setFilter] = useState<AlertType | "all">("all");

  const set = (id: string, status: AlertStatus) =>
    setAlerts(alerts.map(a => a.id === id ? { ...a, status } : a));

  const filtered = alerts.filter(a => filter === "all" || a.type === filter);

  return (
    <AppShell>
      <div className="md:pl-44 space-y-6">
        <header>
          <h1 className="font-display text-3xl font-bold">Alerts</h1>
          <p className="text-muted-foreground">Manage and respond to incoming events.</p>
        </header>

        <div className="flex flex-wrap gap-2">
          {TYPE_FILTERS.map(f => (
            <button key={f.k} onClick={() => setFilter(f.k)}
              className={cn("rounded-full px-4 py-1.5 text-sm font-semibold border",
                filter === f.k ? "bg-gradient-caretaker text-caretaker-foreground border-transparent" : "bg-card border-border hover:bg-muted")}>
              {f.label}
            </button>
          ))}
          <Button variant="outline" className="ml-auto" onClick={() => setAlerts(alerts.map(a => ({...a, status: "acknowledged"})))}>
            Mark all read
          </Button>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-3xl glass p-10 text-center">
            <ShieldAlert className="h-10 w-10 text-muted-foreground mx-auto mb-2" />
            <p className="text-muted-foreground">No alerts to show.</p>
          </div>
        ) : (
          <ul className="space-y-3">
            {filtered.map(a => {
              const Icon = a.type === "sos" ? ShieldAlert : a.type === "location" ? MapPin : MessageSquare;
              const tone = a.type === "sos" ? "text-sos bg-sos/10 border-sos/30" : a.type === "location" ? "text-primary bg-primary/10 border-primary/30" : "text-caretaker bg-caretaker/10 border-caretaker/30";
              return (
                <li key={a.id} className="rounded-2xl glass shadow-card p-4 flex flex-col md:flex-row md:items-center gap-3">
                  <span className={cn("grid h-12 w-12 place-items-center rounded-2xl border", tone)}><Icon className="h-6 w-6" /></span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold">{a.message}</span>
                      <span className="text-xs uppercase tracking-wider rounded-full bg-muted px-2 py-0.5">{a.type}</span>
                      <span className={cn("text-xs uppercase tracking-wider rounded-full px-2 py-0.5",
                        a.status === "new" ? "bg-sos/20 text-sos" : a.status === "acknowledged" ? "bg-gold/20 text-gold" : "bg-primary/20 text-primary")}>{a.status}</span>
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {a.patientName} • {formatDateTime(a.timestamp)}{a.location ? ` • ${a.location.lat.toFixed(3)}, ${a.location.lng.toFixed(3)}` : ""}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {a.status !== "acknowledged" && a.status !== "resolved" && (
                      <Button size="sm" variant="outline" onClick={() => set(a.id, "acknowledged")}>Acknowledge</Button>
                    )}
                    {a.status !== "resolved" && (
                      <Button size="sm" className="bg-gradient-patient text-primary-foreground" onClick={() => set(a.id, "resolved")}>
                        <CheckCircle2 className="h-4 w-4 mr-1" /> Resolve
                      </Button>
                    )}
                    <Button size="icon" variant="ghost" aria-label="Call"><Phone className="h-4 w-4" /></Button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </AppShell>
  );
}
