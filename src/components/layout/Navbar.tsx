import { Link, useNavigate } from "react-router-dom";
import { Ear, LogOut } from "lucide-react";
import { ThemeToggle } from "@/components/app/ThemeToggle";
import { RoleBadge } from "@/components/app/RoleBadge";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";

export const Navbar = () => {
  const { session, logout } = useAuth();
  const nav = useNavigate();
  return (
    <header className="sticky top-0 z-40 glass border-b border-border/60">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-patient text-primary-foreground shadow-glow">
            <Ear className="h-5 w-5" />
          </span>
          <span>Deaf Aider</span>
        </Link>
        <div className="flex items-center gap-2">
          {session && (
            <>
              <span className="hidden sm:block text-sm text-muted-foreground">Hi, <span className="font-semibold text-foreground">{session.name}</span></span>
              <RoleBadge role={session.role} />
            </>
          )}
          <ThemeToggle />
          {session && (
            <Button variant="ghost" size="icon" aria-label="Log out" onClick={() => { logout(); nav("/login"); }}>
              <LogOut className="h-5 w-5" />
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};
