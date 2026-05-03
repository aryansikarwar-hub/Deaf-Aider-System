import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Trash2, Plus, ShieldAlert } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { SOSButton } from "@/components/app/SOSButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useAuth } from "@/context/AuthContext";
import { uid, formatDateTime } from "@/utils/formatters";
import { speak, vibrate, playSosBeep } from "@/utils/speak";
import type { AlertItem, Contact } from "@/types";
import { toast } from "sonner";

const EMERGENCY_PHRASES = ["CALL AMBULANCE", "CALL POLICE", "I AM LOST", "MEDICAL EMERGENCY", "FIRE NEARBY"];

export default function Emergency() {
  const { session } = useAuth();
  const [contacts, setContacts] = useLocalStorage<Contact[]>("deafAider_contacts", [
    { id: uid(), name: "Family", phone: "+1 555 0100", relation: "Family", isPrimary: true },
  ]);
  const [alerts, setAlerts] = useLocalStorage<AlertItem[]>("deafAider_alerts", []);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", phone: "", relation: "Family" });

  const triggerSOS = () => {
    if (countdown !== null) return;
    vibrate([200, 100, 200, 100, 200]);
    let c = 3;
    setCountdown(c);
    const t = setInterval(() => {
      c -= 1;
      if (c <= 0) {
        clearInterval(t);
        setCountdown(null);
        sendAlert();
      } else setCountdown(c);
    }, 800);
  };

  const sendAlert = () => {
    playSosBeep();
    vibrate([300, 150, 300]);
    const finish = (loc?: { lat: number; lng: number }) => {
      const alert: AlertItem = {
        id: uid(), timestamp: Date.now(), type: "sos",
        location: loc, message: "SOS Alert", status: "new",
        patientName: session?.name || "Patient",
      };
      setAlerts([alert, ...alerts].slice(0, 100));
      toast.success(`SOS sent to ${contacts.length} contact${contacts.length !== 1 ? "s" : ""}`);
    };
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (p) => finish({ lat: p.coords.latitude, lng: p.coords.longitude }),
        () => finish()
      );
    } else finish();
  };

  const addContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) return toast.error("Fill name and phone");
    setContacts([...contacts, { id: uid(), name: form.name, phone: form.phone, relation: form.relation }]);
    setForm({ name: "", phone: "", relation: "Family" });
    toast.success("Contact added");
  };

  return (
    <AppShell>
      <div className="md:pl-44 max-w-5xl mx-auto">
        <header className="mb-6 text-center">
          <h1 className="font-display text-3xl font-bold flex items-center justify-center gap-2">
            <ShieldAlert className="h-8 w-8 text-sos" /> Emergency
          </h1>
          <p className="text-muted-foreground">One tap alerts your contacts and shares your location.</p>
        </header>

        {/* SOS Center */}
        <div className="rounded-3xl glass shadow-elegant p-10 flex flex-col items-center">
          {countdown !== null ? (
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="text-center">
              <div className="font-display text-7xl font-bold text-sos">{countdown}</div>
              <p className="mt-2 text-sm text-muted-foreground">Sending SOS… tap cancel to stop</p>
              <Button variant="outline" className="mt-4" onClick={() => setCountdown(null)}>Cancel</Button>
            </motion.div>
          ) : (
            <>
              <SOSButton size="xl" onClick={triggerSOS} />
              <p className="mt-6 text-sm text-muted-foreground">Press and hold helps — but a single tap triggers a 3-second countdown.</p>
            </>
          )}
        </div>

        {/* Quick phrases */}
        <div className="mt-8 rounded-3xl glass shadow-card p-6">
          <h3 className="font-display text-lg font-semibold mb-3">Emergency phrases</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {EMERGENCY_PHRASES.map((p) => (
              <Button key={p} onClick={() => speak(p, { rate: 0.9, volume: 1 })}
                className="h-14 bg-gradient-sos text-sos-foreground hover:opacity-90 font-bold tracking-wide">
                {p}
              </Button>
            ))}
          </div>
        </div>

        {/* Contacts */}
        <div className="mt-8 grid lg:grid-cols-2 gap-6">
          <div className="rounded-3xl glass shadow-card p-6">
            <h3 className="font-display text-lg font-semibold mb-3">Emergency contacts</h3>
            <ul className="space-y-2">
              {contacts.map((c) => (
                <li key={c.id} className="flex items-center justify-between rounded-2xl bg-card border border-border p-3">
                  <div>
                    <div className="font-semibold">{c.name}{c.isPrimary && <span className="ml-2 text-[10px] uppercase font-bold text-gold">Primary</span>}</div>
                    <div className="text-xs text-muted-foreground">{c.phone} • {c.relation}</div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button size="icon" variant="ghost" asChild><a href={`tel:${c.phone}`} aria-label="Call"><Phone className="h-4 w-4" /></a></Button>
                    <Button size="icon" variant="ghost" onClick={() => setContacts(contacts.filter(x => x.id !== c.id))} aria-label="Remove"><Trash2 className="h-4 w-4" /></Button>
                  </div>
                </li>
              ))}
            </ul>
            <form onSubmit={addContact} className="mt-4 grid sm:grid-cols-3 gap-2">
              <div className="sm:col-span-1"><Label className="text-xs">Name</Label><Input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} /></div>
              <div className="sm:col-span-1"><Label className="text-xs">Phone</Label><Input value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} /></div>
              <div className="sm:col-span-1"><Label className="text-xs">Relation</Label><Input value={form.relation} onChange={(e) => setForm({...form, relation: e.target.value})} /></div>
              <Button type="submit" className="sm:col-span-3 bg-gradient-patient text-primary-foreground"><Plus className="h-4 w-4 mr-1" /> Add contact</Button>
            </form>
          </div>

          <div className="rounded-3xl glass shadow-card p-6">
            <h3 className="font-display text-lg font-semibold mb-3">Alert history</h3>
            {alerts.length === 0 && <p className="text-sm text-muted-foreground">No alerts sent yet.</p>}
            <ul className="space-y-2 max-h-96 overflow-auto pr-1">
              {alerts.map((a) => (
                <li key={a.id} className="rounded-2xl bg-card border border-border p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sos">{a.message}</span>
                    <span className="text-xs uppercase font-bold rounded-full bg-sos/15 text-sos px-2 py-0.5">{a.status}</span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">{formatDateTime(a.timestamp)}</div>
                  {a.location && <div className="text-xs text-muted-foreground">{a.location.lat.toFixed(4)}, {a.location.lng.toFixed(4)}</div>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
