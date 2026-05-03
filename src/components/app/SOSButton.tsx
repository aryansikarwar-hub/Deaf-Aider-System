import { ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  size?: "sm" | "md" | "lg" | "xl";
  showLabel?: boolean;
  onClick?: () => void;
  className?: string;
}
const sizes = { sm: "h-12 w-12 text-xs", md: "h-20 w-20 text-sm", lg: "h-32 w-32 text-base", xl: "h-48 w-48 text-lg" };

export const SOSButton = ({ size = "lg", showLabel = true, onClick, className }: Props) => (
  <button
    onClick={onClick}
    aria-label="Send SOS emergency alert"
    className={cn(
      "relative inline-flex flex-col items-center justify-center rounded-full bg-gradient-sos text-sos-foreground font-display font-bold tracking-widest shadow-sos animate-pulse-sos transition-transform active:scale-95",
      sizes[size],
      className
    )}
  >
    <span className="absolute inset-0 rounded-full bg-sos/40 animate-pulse-ring" aria-hidden />
    <ShieldAlert className={cn(size === "xl" ? "h-14 w-14" : size === "lg" ? "h-10 w-10" : "h-6 w-6", "mb-1")} />
    {showLabel && <span>SOS</span>}
  </button>
);
