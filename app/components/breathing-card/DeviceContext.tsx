"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { DeviceState } from "./types";

interface DeviceContextType {
  deviceState: DeviceState;
  refreshDevices: () => void;
}

const DeviceContext = createContext<DeviceContextType | undefined>(undefined);

export function useDeviceState() {
  const context = useContext(DeviceContext);
  if (context === undefined) {
    throw new Error("useDeviceState must be used within a DeviceProvider");
  }
  return context;
}

interface DeviceProviderProps {
  children: ReactNode;
}

// Mock device state for demonstration
function createMockDeviceState(): DeviceState {
  // Simulate random device states for demo purposes
  const wearableStates: Array<{
    status: "ok" | "warn" | "off";
    batteryPct?: number;
  }> = [
    { status: "ok", batteryPct: 78 },
    { status: "warn", batteryPct: 12 },
    { status: "off" },
  ];

  const headphoneStates: Array<{ status: "ok" | "warn" | "off" }> = [
    { status: "ok" },
    { status: "off" },
  ];

  const wearable =
    wearableStates[Math.floor(Math.random() * wearableStates.length)];
  const headphones =
    headphoneStates[Math.floor(Math.random() * headphoneStates.length)];

  return {
    wearable: {
      status: wearable.status,
      batteryPct: wearable.batteryPct,
      sealOk: wearable.status === "ok" ? Math.random() > 0.2 : undefined,
    },
    headphones: {
      status: headphones.status,
    },
  };
}

export function DeviceProvider({ children }: DeviceProviderProps) {
  const [deviceState, setDeviceState] = useState<DeviceState>(() =>
    createMockDeviceState()
  );

  const refreshDevices = () => {
    setDeviceState(createMockDeviceState());
  };

  // Simulate device state changes over time
  useEffect(() => {
    const interval = setInterval(() => {
      // Occasionally update device state to simulate real device changes
      if (Math.random() < 0.1) {
        // 10% chance every 5 seconds
        setDeviceState(createMockDeviceState());
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <DeviceContext.Provider value={{ deviceState, refreshDevices }}>
      {children}
    </DeviceContext.Provider>
  );
}
