import { Mic, MicOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  isListening: boolean;
  onClick: () => void;
  size?: "md" | "lg";
}
export const MicButton = ({ isListening, onClick, size = "lg" }: Props) => (
  <button
    onClick={onClick}
    aria-label={isListening ? "Stop listening" : "Start listening"}
    className={cn(
      "relative inline-flex items-center justify-center rounded-full transition-all active:scale-95 shadow-elegant",
      size === "lg" ? "h-32 w-32" : "h-16 w-16",
      isListening ? "bg-gradient-patient text-primary-foreground" : "bg-card text-foreground border border-border hover:border-primary"
    )}
  >
    {isListening && <span className="absolute inset-0 rounded-full bg-primary/40 animate-pulse-ring" aria-hidden />}
    {isListening ? <Mic className={size === "lg" ? "h-12 w-12" : "h-6 w-6"} /> : <MicOff className={size === "lg" ? "h-12 w-12" : "h-6 w-6"} />}
  </button>
);
