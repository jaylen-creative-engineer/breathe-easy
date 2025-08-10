export type DeviceStatus = "ok" | "warn" | "off";

export interface DeviceState {
  wearable: {
    status: DeviceStatus;
    batteryPct?: number;
    sealOk?: boolean;
  };
  headphones: {
    status: DeviceStatus;
  };
}

export interface Instructor {
  id: string;
  name: string;
  avatarUrl: string;
  credential?: string;
  rating?: {
    value: number;
    count: number;
  };
}

export interface LastMetrics {
  nasalPct?: number;
  cadenceAdherencePct?: number;
}

export interface BreathingCardData {
  id: string;
  title: string; // "Breathing Space"
  benefit: string; // "Reset in 5 minutes"
  outcome: "calm" | "focus" | "sleep";
  durationMin: number; // 5
  difficulty: 1 | 2 | 3;
  technique?: "box" | "478" | "resonant" | "custom";
  tags?: string[]; // ['Quick']
  recommended?: boolean;
  instructor: Instructor;
  last?: LastMetrics;
  programProgress?: number; // 0-100 for progress ring
  streak?: number; // streak count
}

export interface BreathingCardHandlers {
  onStart: (mode: "normal" | "audioOnly") => void;
  onCustomize: (id: string) => void;
  onSaveToggle?: (id: string, saved: boolean) => void;
}

export type CardState = "glance" | "peek" | "expanded" | "error";

export interface BreathingCardProps {
  data: BreathingCardData;
  device: DeviceState;
  saved?: boolean;
  handlers: BreathingCardHandlers;
}
