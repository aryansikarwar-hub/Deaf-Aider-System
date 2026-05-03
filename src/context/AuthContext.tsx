import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import type { Session, Role } from "@/types";

interface Ctx {
  session: Session | null;
  login: (s: Session) => void;
  logout: () => void;
}
const AuthCtx = createContext<Ctx>({ session: null, login: () => {}, logout: () => {} });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(() => {
    try {
      const raw = localStorage.getItem("deafAider_session");
      return raw ? (JSON.parse(raw) as Session) : null;
    } catch { return null; }
  });
  useEffect(() => {
    if (session) localStorage.setItem("deafAider_session", JSON.stringify(session));
    else localStorage.removeItem("deafAider_session");
  }, [session]);
  return (
    <AuthCtx.Provider
      value={{
        session,
        login: (s) => setSession(s),
        logout: () => setSession(null),
      }}
    >
      {children}
    </AuthCtx.Provider>
  );
}
export const useAuth = () => useContext(AuthCtx);
export type { Role };
