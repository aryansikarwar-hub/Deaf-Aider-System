import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff, Ear } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { ThemeToggle } from "@/components/app/ThemeToggle";
import { useAuth } from "@/context/AuthContext";
import type { Role } from "@/types";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function Login() {
  const [params] = useSearchParams();
  const initialRole = (params.get("role") as Role) === "caretaker" ? "caretaker" : "patient";
  const [role, setRole] = useState<Role>(initialRole);
  const [name, setName] = useState("");
  const [pin, setPin] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const { login } = useAuth();
  const nav = useNavigate();

  useEffect(() => { setRole(initialRole); }, [initialRole]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return toast.error("Please enter your name");
    if (!/^\d{4}$/.test(pin)) return toast.error("PIN must be 4 digits");
    login({ name: name.trim(), role, pin, loggedIn: true, loginTime: Date.now() });
    toast.success(`Welcome back, ${name}!`);
    nav(role === "patient" ? "/patient/dashboard" : "/caretaker/dashboard");
  };

  return (
    <div className="min-h-screen grid place-items-center px-4 py-10">
      <div className="absolute top-4 right-4"><ThemeToggle /></div>
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className={cn(
          "w-full max-w-md rounded-3xl glass shadow-elegant p-8 border-2 transition-colors",
          role === "patient" ? "border-primary/30" : "border-caretaker/30"
        )}
      >
        <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg justify-center">
          <span className={cn("grid h-9 w-9 place-items-center rounded-xl text-white",
            role === "patient" ? "bg-gradient-patient" : "bg-gradient-caretaker")}>
            <Ear className="h-5 w-5" />
          </span>
          Deaf Aider
        </Link>

        <h1 className="mt-6 font-display text-2xl font-bold text-center">Welcome back</h1>
        <p className="mt-1 text-sm text-muted-foreground text-center">Log in to continue your journey.</p>

        {/* Role pill */}
        <div className="mt-6 grid grid-cols-2 rounded-full bg-muted p-1 relative">
          <button type="button" onClick={() => setRole("patient")}
            className={cn("relative z-10 py-2 text-sm font-semibold transition-colors", role === "patient" ? "text-primary-foreground" : "text-muted-foreground")}>
            Patient
          </button>
          <button type="button" onClick={() => setRole("caretaker")}
            className={cn("relative z-10 py-2 text-sm font-semibold transition-colors", role === "caretaker" ? "text-caretaker-foreground" : "text-muted-foreground")}>
            Caretaker
          </button>
          <motion.div
            layout transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className={cn("absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full",
              role === "patient" ? "left-1 bg-gradient-patient" : "left-[calc(50%+0px)] bg-gradient-caretaker")}
          />
        </div>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <div>
            <Label htmlFor="name">Full name</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" autoComplete="name" />
          </div>
          <div>
            <Label htmlFor="pin">4-digit PIN</Label>
            <div className="relative">
              <Input id="pin" type={show ? "text" : "password"} maxLength={4} inputMode="numeric"
                value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))} placeholder="••••" />
              <button type="button" onClick={() => setShow(s => !s)}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-muted-foreground" aria-label="Toggle PIN visibility">
                {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Switch id="remember" checked={remember} onCheckedChange={setRemember} />
              <Label htmlFor="remember" className="text-sm text-muted-foreground">Remember me</Label>
            </div>
            <Link to="/register" className="text-sm font-medium text-primary hover:underline">Create account</Link>
          </div>
          <Button type="submit" className={cn("w-full text-white", role === "patient" ? "bg-gradient-patient hover:opacity-90" : "bg-gradient-caretaker hover:opacity-90")}>
            Log in as {role}
          </Button>
        </form>
      </motion.div>
    </div>
  );
}
