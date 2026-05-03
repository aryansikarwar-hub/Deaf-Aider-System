import type { Intent } from "@/types";

const EMERGENCY = ["help","emergency","pain","hurt","fire","police","ambulance","accident","bleeding","unconscious","sos","danger","faint","attack","stroke","heart"];
const COMMUNICATION = ["tell","say","ask","need","want","please","thank","hello","hi","sorry","good","bye","yes","no","okay"];

export function detectIntent(text: string): { intent: Intent; confidence: number } {
  const t = text.toLowerCase();
  let eScore = 0, cScore = 0;
  EMERGENCY.forEach(k => { if (t.includes(k)) eScore++; });
  COMMUNICATION.forEach(k => { if (t.includes(k)) cScore++; });
  if (eScore > 0) return { intent: "emergency", confidence: Math.min(1, eScore / 2) };
  if (cScore > 0) return { intent: "communication", confidence: Math.min(1, cScore / 2) };
  return { intent: "knowledge", confidence: 0.6 };
}
