import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Ear } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ThemeToggle } from "@/components/app/ThemeToggle";
import { useAuth } from "@/context/AuthContext";
import type { Role } from "@/types";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function Register() {
  const [role, setRole] = useState<Role>("patient");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pin, setPin] = useState("");
  const [pin2, setPin2] = useState("");
  const [code, setCode] = useState("");
  const { login } = useAuth();
  const nav = useNavigate();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return toast.error("Enter your name");
    if (!/^\+?\d{7,15}$/.test(phone)) return toast.error("Enter a valid phone number");
    if (!/^\d{4}$/.test(pin)) return toast.error("PIN must be 4 digits");
    if (pin !== pin2) return toast.error("PINs don't match");
    const pairing = code.trim() || Math.floor(100000 + Math.random() * 900000).toString();
    login({ name: name.trim(), role, pin, loggedIn: true, loginTime: Date.now(), phone, pairingCode: pairing });
    toast.success(`Account created. Pairing code: ${pairing}`);
    nav(role === "patient" ? "/patient/dashboard" : "/caretaker/dashboard");
  };

  return (
    <div className="min-h-screen grid place-items-center px-4 py-10">
      <div className="absolute top-4 right-4"><ThemeToggle /></div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className={cn("w-full max-w-md rounded-3xl glass shadow-elegant p-8 border-2",
          role === "patient" ? "border-primary/30" : "border-caretaker/30")}>
        <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg justify-center">
          <span className={cn("grid h-9 w-9 place-items-center rounded-xl text-white",
            role === "patient" ? "bg-gradient-patient" : "bg-gradient-caretaker")}>
            <Ear className="h-5 w-5" />
          </span>
          Deaf Aider
        </Link>
        <h1 className="mt-6 font-display text-2xl font-bold text-center">Create your account</h1>

        <div className="mt-6 grid grid-cols-2 rounded-full bg-muted p-1 relative">
          <button type="button" onClick={() => setRole("patient")}
            className={cn("relative z-10 py-2 text-sm font-semibold", role === "patient" ? "text-primary-foreground" : "text-muted-foreground")}>Patient</button>
          <button type="button" onClick={() => setRole("caretaker")}
            className={cn("relative z-10 py-2 text-sm font-semibold", role === "caretaker" ? "text-caretaker-foreground" : "text-muted-foreground")}>Caretaker</button>
          <motion.div layout transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className={cn("absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full",
              role === "patient" ? "left-1 bg-gradient-patient" : "left-[calc(50%+0px)] bg-gradient-caretaker")} />
        </div>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <div><Label>Full name</Label><Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" /></div>
          <div><Label>Phone number</Label><Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1 555 123 4567" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><Label>PIN</Label><Input maxLength={4} inputMode="numeric" value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))} placeholder="4 digits" /></div>
            <div><Label>Confirm PIN</Label><Input maxLength={4} inputMode="numeric" value={pin2} onChange={(e) => setPin2(e.target.value.replace(/\D/g, ""))} placeholder="4 digits" /></div>
          </div>
          <div>
            <Label>{role === "caretaker" ? "Patient pairing code" : "Pairing code (optional)"}</Label>
            <Input value={code} onChange={(e) => setCode(e.target.value)} placeholder="6-digit code" />
            <p className="mt-1 text-xs text-muted-foreground">Used to connect patients with caretakers.</p>
          </div>
          <Button type="submit" className={cn("w-full text-white", role === "patient" ? "bg-gradient-patient hover:opacity-90" : "bg-gradient-caretaker hover:opacity-90")}>
            Create account
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            Already have an account? <Link to="/login" className="font-semibold text-primary hover:underline">Log in</Link>
          </p>
        </form>
      </motion.div>
    </div>
  );
}
