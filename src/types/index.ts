export type Role = "patient" | "caretaker";

export interface Session {
  name: string;
  role: Role;
  pin: string;
  loggedIn: boolean;
  loginTime: number;
  phone?: string;
  pairingCode?: string;
}

export interface Contact {
  id: string;
  name: string;
  phone: string;
  relation: string;
  isPrimary?: boolean;
}

export type AlertType = "sos" | "location" | "message";
export type AlertStatus = "new" | "acknowledged" | "resolved";

export interface AlertItem {
  id: string;
  timestamp: number;
  type: AlertType;
  location?: { lat: number; lng: number; placeName?: string };
  message: string;
  status: AlertStatus;
  patientName: string;
}

export type Intent = "emergency" | "communication" | "knowledge";

export interface MessageItem {
  id: string;
  timestamp: number;
  text: string;
  intent: Intent;
  lang: string;
  direction: "out" | "in";
}

export interface LocationPoint {
  timestamp: number;
  lat: number;
  lng: number;
  placeName?: string;
  accuracy?: number;
}

export interface Settings {
  language: "en-US" | "hi-IN" | "both";
  speechRate: number;
  speechPitch: number;
  volume: number;
  notifications: {
    sos: boolean;
    location: boolean;
    family: boolean;
    sound: boolean;
    vibration: boolean;
  };
  hardware: {
    gps: boolean;
    gsm: boolean;
    vibration: boolean;
    audio: boolean;
  };
}
