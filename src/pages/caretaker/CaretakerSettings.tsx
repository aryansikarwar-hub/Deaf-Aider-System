import { AppShell } from "@/components/layout/AppShell";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useNavigate } from "react-router-dom";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { toast } from "sonner";

export default function CaretakerSettings() {
  const { session, logout } = useAuth();
  const nav = useNavigate();
  const [code, setCode] = useLocalStorage<string>("deafAider_paired_patient", "");
  const [prefs, setPrefs] = useLocalStorage("deafAider_caretaker_prefs", {
    sosAlerts: true, locationAlerts: true, messageAlerts: true, sound: true,
  });
  return (
    <AppShell>
      <div className="md:pl-44 max-w-3xl mx-auto space-y-6">
        <header>
          <h1 className="font-display text-3xl font-bold">Caretaker settings</h1>
          <p className="text-muted-foreground">Manage your pairing and notifications.</p>
        </header>

        <section className="rounded-3xl glass shadow-card p-6">
          <h2 className="font-display text-xl font-semibold mb-4">Profile</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            <div><Label>Name</Label><Input value={session?.name || ""} readOnly /></div>
            <div><Label>Phone</Label><Input value={session?.phone || ""} readOnly /></div>
          </div>
        </section>

        <section className="rounded-3xl glass shadow-card p-6">
          <h2 className="font-display text-xl font-semibold mb-4">Pair with patient</h2>
          <div className="flex gap-2">
            <Input placeholder="Enter 6-digit pairing code" value={code} onChange={(e) => setCode(e.target.value)} />
            <Button onClick={() => toast.success("Patient paired")} className="bg-gradient-caretaker text-caretaker-foreground">Pair</Button>
          </div>
        </section>

        <section className="rounded-3xl glass shadow-card p-6">
          <h2 className="font-display text-xl font-semibold mb-4">Notifications</h2>
          <div className="space-y-3">
            {Object.entries(prefs).map(([k, v]) => (
              <div key={k} className="flex items-center justify-between">
                <Label className="capitalize">{k.replace(/([A-Z])/g, " $1")}</Label>
                <Switch checked={v as boolean} onCheckedChange={(c) => setPrefs({...prefs, [k]: c} as any)} />
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-sos/40 bg-sos/5 p-6">
          <h2 className="font-display text-xl font-semibold text-sos mb-4">Danger zone</h2>
          <Button variant="outline" onClick={() => { logout(); nav("/login"); }}>Log out</Button>
        </section>
      </div>
    </AppShell>
  );
}
