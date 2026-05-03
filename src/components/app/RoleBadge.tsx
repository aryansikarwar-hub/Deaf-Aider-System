import { cn } from "@/lib/utils";
import type { Role } from "@/types";

export const RoleBadge = ({ role, className }: { role: Role; className?: string }) => (
  <span
    className={cn(
      "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
      role === "patient"
        ? "bg-primary/10 text-primary border border-primary/20"
        : "bg-caretaker/10 text-caretaker border border-caretaker/20",
      className
    )}
  >
    <span className={cn("h-2 w-2 rounded-full", role === "patient" ? "bg-primary" : "bg-caretaker")} />
    {role === "patient" ? "Patient" : "Caretaker"}
  </span>
);
