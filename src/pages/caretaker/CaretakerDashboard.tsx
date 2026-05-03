import { AppShell } from "@/components/layout/AppShell";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import type { AlertItem } from "@/types";
import { Activity, Bell, MapPin, Users } from "lucide-react";
import { relativeTime } from "@/utils/formatters";
import { Link } from "react-router-dom";

export default function CaretakerDashboard() {
  const [alerts] = useLocalStorage<AlertItem[]>("deafAider_alerts", []);
  const today = alerts.filter(a => Date.now() - a.timestamp < 24 * 3600 * 1000);
  const stats = [
    { label: "Active patients", value: "1", icon: Users, color: "text-caretaker bg-caretaker/10" },
    { label: "Alerts today", value: String(today.length), icon: Bell, color: "text-sos bg-sos/10" },
    { label: "Location updates", value: String(JSON.parse(localStorage.getItem("deafAider_location_history") || "[]").length), icon: MapPin, color: "text-primary bg-primary/10" },
    { label: "Response rate", value: "98%", icon: Activity, color: "text-gold bg-gold/10" },
  ];
  return (
    <AppShell>
      <div className="md:pl-44">
        <header className="mb-6">
          <h1 className="font-display text-3xl font-bold">Caretaker dashboard</h1>
          <p className="text-muted-foreground">Stay close. Respond fast.</p>
        </header>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-3xl glass shadow-card p-5">
              <span className={`grid h-10 w-10 place-items-center rounded-xl ${s.color}`}><s.icon className="h-5 w-5" /></span>
              <div className="mt-3 font-display text-3xl font-bold">{s.value}</div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-3xl glass shadow-card p-6">
            <h3 className="font-display text-lg font-semibold mb-3">Patients</h3>
            <PatientCard />
          </div>
          <div className="rounded-3xl glass shadow-card p-6">
            <h3 className="font-display text-lg font-semibold mb-3">Live alert feed</h3>
            {alerts.length === 0 && <p className="text-sm text-muted-foreground">All quiet. No alerts yet.</p>}
            <ul className="space-y-2 max-h-[28rem] overflow-auto pr-1">
              {alerts.slice(0, 20).map(a => (
                <li key={a.id} className="rounded-2xl bg-card border border-border p-3">
                  <div className="flex items-center justify-between">
                    <span className={`font-semibold ${a.type === "sos" ? "text-sos" : a.type === "location" ? "text-primary" : "text-caretaker"}`}>{a.message}</span>
                    <span className="text-xs text-muted-foreground">{relativeTime(a.timestamp)}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">{a.patientName}{a.location ? ` • ${a.location.lat.toFixed(3)}, ${a.location.lng.toFixed(3)}` : ""}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function PatientCard() {
  const session = JSON.parse(localStorage.getItem("deafAider_session") || "null");
  const lastLoc = (JSON.parse(localStorage.getItem("deafAider_location_history") || "[]")).slice(-1)[0];
  const lastAlert = (JSON.parse(localStorage.getItem("deafAider_alerts") || "[]"))[0];
  const status = lastAlert?.type === "sos" ? "SOS" : "Online";
  return (
    <div className="rounded-2xl bg-card border border-border p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-patient text-primary-foreground font-bold text-lg">
            {(session?.name || "P").slice(0,1).toUpperCase()}
          </div>
          <div>
            <div className="font-semibold">{session?.name || "Linked patient"}</div>
            <div className="text-xs text-muted-foreground">Pairing: {session?.pairingCode || "—"}</div>
          </div>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-bold ${status === "SOS" ? "bg-sos text-sos-foreground" : "bg-primary/15 text-primary"}`}>{status}</span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
        <div><div className="text-xs text-muted-foreground">Last location</div><div className="line-clamp-1">{lastLoc?.placeName || "Unknown"}</div></div>
        <div><div className="text-xs text-muted-foreground">Last seen</div><div>{lastLoc ? relativeTime(lastLoc.timestamp) : "—"}</div></div>
      </div>
      <div className="mt-4 flex gap-2">
        <Link to="/caretaker/monitor" className="flex-1 inline-flex justify-center items-center rounded-xl bg-gradient-caretaker text-caretaker-foreground py-2.5 text-sm font-semibold">View details</Link>
        <Link to="/caretaker/alerts" className="flex-1 inline-flex justify-center items-center rounded-xl bg-card border border-border py-2.5 text-sm font-semibold">All alerts</Link>
      </div>
    </div>
  );
}
