import { AppShell } from "@/components/layout/AppShell";
import { useAuth } from "@/context/AuthContext";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import type { Settings } from "@/types";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { speak } from "@/utils/speak";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const DEFAULTS: Settings = {
  language: "en-US", speechRate: 1, speechPitch: 1, volume: 1,
  notifications: { sos: true, location: true, family: true, sound: true, vibration: true },
  hardware: { gps: true, gsm: false, vibration: true, audio: true },
};

export default function SettingsPage() {
  const { session, logout } = useAuth();
  const nav = useNavigate();
  const [s, setS] = useLocalStorage<Settings>("deafAider_settings", DEFAULTS);

  return (
    <AppShell>
      <div className="md:pl-44 max-w-3xl mx-auto space-y-6">
        <header>
          <h1 className="font-display text-3xl font-bold">Settings</h1>
          <p className="text-muted-foreground">Personalize speech, alerts and connections.</p>
        </header>

        <section className="rounded-3xl glass shadow-card p-6">
          <h2 className="font-display text-xl font-semibold mb-4">Profile</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            <div><Label>Name</Label><Input value={session?.name || ""} readOnly /></div>
            <div><Label>Phone</Label><Input value={session?.phone || ""} readOnly /></div>
            <div className="sm:col-span-2"><Label>Pairing code</Label><Input value={session?.pairingCode || "—"} readOnly /></div>
          </div>
        </section>

        <section className="rounded-3xl glass shadow-card p-6">
          <h2 className="font-display text-xl font-semibold mb-4">Language</h2>
          <div className="grid grid-cols-3 gap-2">
            {(["en-US","hi-IN","both"] as const).map(l => (
              <button key={l} onClick={() => setS({...s, language: l})}
                className={cn("rounded-xl border py-3 font-semibold capitalize",
                  s.language === l ? "bg-gradient-patient text-primary-foreground border-transparent" : "bg-card border-border hover:bg-muted")}>
                {l === "en-US" ? "English" : l === "hi-IN" ? "Hindi" : "Both"}
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-3xl glass shadow-card p-6">
          <h2 className="font-display text-xl font-semibold mb-4">Speech</h2>
          <div className="space-y-4">
            <div><Label>Rate ({s.speechRate.toFixed(1)})</Label><Slider min={0.5} max={2} step={0.1} value={[s.speechRate]} onValueChange={(v) => setS({...s, speechRate: v[0]})} /></div>
            <div><Label>Pitch ({s.speechPitch.toFixed(1)})</Label><Slider min={0.5} max={2} step={0.1} value={[s.speechPitch]} onValueChange={(v) => setS({...s, speechPitch: v[0]})} /></div>
            <div><Label>Volume ({s.volume.toFixed(1)})</Label><Slider min={0} max={1} step={0.1} value={[s.volume]} onValueChange={(v) => setS({...s, volume: v[0]})} /></div>
            <Button variant="outline" onClick={() => speak("Hello, this is your voice settings preview.", { lang: s.language === "hi-IN" ? "hi-IN" : "en-US", rate: s.speechRate, pitch: s.speechPitch, volume: s.volume })}>
              Test voice
            </Button>
          </div>
        </section>

        <section className="rounded-3xl glass shadow-card p-6">
          <h2 className="font-display text-xl font-semibold mb-4">Notifications</h2>
          <div className="space-y-3">
            {Object.entries(s.notifications).map(([k, v]) => (
              <div key={k} className="flex items-center justify-between">
                <Label className="capitalize">{k}</Label>
                <Switch checked={v} onCheckedChange={(c) => setS({...s, notifications: {...s.notifications, [k]: c}})} />
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl glass shadow-card p-6">
          <h2 className="font-display text-xl font-semibold mb-4">Hardware</h2>
          <div className="space-y-3">
            {Object.entries(s.hardware).map(([k, v]) => (
              <div key={k} className="flex items-center justify-between">
                <Label className="uppercase tracking-wide text-xs">{k}</Label>
                <Switch checked={v} onCheckedChange={(c) => setS({...s, hardware: {...s.hardware, [k]: c}})} />
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-sos/40 bg-sos/5 p-6">
          <h2 className="font-display text-xl font-semibold text-sos mb-4">Danger zone</h2>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button variant="destructive" onClick={() => {
              if (!confirm("Clear all stored Deaf Aider data?")) return;
              ["deafAider_session","deafAider_settings","deafAider_contacts","deafAider_alerts","deafAider_messages","deafAider_location_history"].forEach(k => localStorage.removeItem(k));
              toast.success("All data cleared");
              logout(); nav("/login");
            }}>Clear all data</Button>
            <Button variant="outline" onClick={() => { logout(); nav("/login"); }}>Log out</Button>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
