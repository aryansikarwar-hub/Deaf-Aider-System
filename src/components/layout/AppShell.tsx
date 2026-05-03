import { ReactNode } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Navbar } from "./Navbar";
import { useAuth } from "@/context/AuthContext";
import {
  Activity, ShieldAlert, MapPin, Settings as SettingsIcon, Users, Bell
} from "lucide-react";
import { cn } from "@/lib/utils";

const PATIENT_LINKS = [
  { to: "/patient/dashboard", label: "Dashboard", icon: Activity },
  { to: "/patient/emergency", label: "Emergency", icon: ShieldAlert },
  { to: "/patient/location", label: "Location", icon: MapPin },
  { to: "/patient/settings", label: "Settings", icon: SettingsIcon },
];
const CARETAKER_LINKS = [
  { to: "/caretaker/dashboard", label: "Dashboard", icon: Activity },
  { to: "/caretaker/monitor", label: "Patient", icon: Users },
  { to: "/caretaker/alerts", label: "Alerts", icon: Bell },
  { to: "/caretaker/settings", label: "Settings", icon: SettingsIcon },
];

export const AppShell = ({ children }: { children: ReactNode }) => {
  const { session } = useAuth();
  const links = session?.role === "caretaker" ? CARETAKER_LINKS : PATIENT_LINKS;
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 container py-6 pb-24 md:pb-6">{children}</div>
      <nav className="md:hidden fixed bottom-0 left-0 right-0 glass border-t border-border z-40">
        <ul className="grid grid-cols-4">
          {links.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink to={to} className={({ isActive }) => cn(
                "flex flex-col items-center gap-1 py-2.5 text-xs",
                isActive ? "text-primary" : "text-muted-foreground"
              )}>
                <Icon className="h-5 w-5" /> {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <nav className="hidden md:block fixed left-4 top-24 z-30">
        <ul className="glass rounded-2xl p-2 shadow-card flex flex-col gap-1">
          {links.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink to={to} className={({ isActive }) => cn(
                "flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors",
                isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted text-foreground"
              )}>
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};
