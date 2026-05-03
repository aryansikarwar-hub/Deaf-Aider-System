import { AppShell } from "@/components/layout/AppShell";
import { LiveMap } from "@/components/map/LiveMap";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import type { AlertItem, MessageItem, LocationPoint } from "@/types";
import { useAuth } from "@/context/AuthContext";
import { relativeTime, formatTime } from "@/utils/formatters";
import { Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function PatientMonitor() {
  const { session } = useAuth();
  const [alerts] = useLocalStorage<AlertItem[]>("deafAider_alerts", []);
  const [messages] = useLocalStorage<MessageItem[]>("deafAider_messages", []);
  const history = (JSON.parse(localStorage.getItem("deafAider_location_history") || "[]") as LocationPoint[]);
  const last = history[history.length - 1];
  const center: [number, number] = last ? [last.lat, last.lng] : [40.7128, -74.006];
  const lastSos = alerts.find(a => a.type === "sos");

  return (
    <AppShell>
      <div className="md:pl-44 space-y-6">
        <header>
          <h1 className="font-display text-3xl font-bold">Patient monitor</h1>
          <p className="text-muted-foreground">Live status, location and conversation history.</p>
        </header>

        <div className="rounded-3xl glass shadow-card p-6 flex items-center gap-5 flex-wrap">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-gradient-patient text-primary-foreground font-bold text-2xl">
            {(session?.name || "P").slice(0,1).toUpperCase()}
          </div>
          <div className="flex-1 min-w-[12rem]">
            <div className="font-display text-xl font-bold">{session?.name || "Linked patient"}</div>
            <div className="text-sm text-muted-foreground">Pairing: {session?.pairingCode || "—"}</div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline"><Phone className="h-4 w-4 mr-2" /> Call</Button>
            <Button onClick={() => toast.success("Message sent to patient")} className="bg-gradient-caretaker text-caretaker-foreground"><Send className="h-4 w-4 mr-2" /> Send</Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-3xl glass shadow-card p-4">
            <div className="px-2 pb-3 text-sm text-muted-foreground">{last ? `Near ${last.placeName || "—"}` : "No location data yet"}</div>
            <div className="h-[360px]"><LiveMap center={center} markers={last ? [{ position: center, label: last.placeName }] : []} /></div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl glass shadow-card p-6">
              <h3 className="font-display text-lg font-semibold mb-3">Vitals</h3>
              <ul className="text-sm space-y-2">
                <li className="flex justify-between"><span>Last SOS</span><span className="text-muted-foreground">{lastSos ? relativeTime(lastSos.timestamp) : "—"}</span></li>
                <li className="flex justify-between"><span>Last location</span><span className="text-muted-foreground">{last ? relativeTime(last.timestamp) : "—"}</span></li>
                <li className="flex justify-between"><span>Last message</span><span className="text-muted-foreground">{messages[0] ? relativeTime(messages[0].timestamp) : "—"}</span></li>
              </ul>
            </div>
            <div className="rounded-3xl glass shadow-card p-6">
              <h3 className="font-display text-lg font-semibold mb-3">Recent messages</h3>
              {messages.length === 0 && <p className="text-sm text-muted-foreground">No messages yet.</p>}
              <ul className="space-y-2 max-h-64 overflow-auto pr-1">
                {messages.slice(0, 10).map(m => (
                  <li key={m.id} className="rounded-2xl bg-card border border-border p-3">
                    <div className="text-sm">{m.text}</div>
                    <div className="text-xs text-muted-foreground">{formatTime(m.timestamp)} • {m.intent}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
