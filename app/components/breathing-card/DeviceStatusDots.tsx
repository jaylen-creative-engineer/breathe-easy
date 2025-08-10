import React from "react";
import { Headphones, Activity } from "lucide-react";
import { DeviceState, DeviceStatus } from "./types";

interface DeviceStatusDotsProps {
  state: DeviceState;
}

function getStatusColor(status: DeviceStatus) {
  switch (status) {
    case "ok":
      return "text-green-400 bg-green-400/20 border-green-400/30";
    case "warn":
      return "text-amber-400 bg-amber-400/20 border-amber-400/30";
    case "off":
      return "text-gray-400 bg-gray-400/20 border-gray-400/30";
  }
}

function getTooltipText(
  deviceType: "wearable" | "headphones",
  status: DeviceStatus,
  batteryPct?: number
) {
  const deviceName = deviceType === "wearable" ? "Wearable" : "Headphones";

  switch (status) {
    case "ok":
      if (deviceType === "wearable" && batteryPct !== undefined) {
        return `${deviceName} ready (${batteryPct}%)`;
      }
      return `${deviceName} connected`;
    case "warn":
      if (deviceType === "wearable" && batteryPct !== undefined) {
        return `${deviceName} low battery (${batteryPct}%). Good for ~1 session.`;
      }
      return `${deviceName} warning`;
    case "off":
      return `${deviceName} not ${
        deviceType === "wearable" ? "found" : "connected"
      }. ${deviceType === "wearable" ? "Start audio‑only or connect." : ""}`;
  }
}

export function DeviceStatusDots({ state }: DeviceStatusDotsProps) {
  const wearableTooltip = getTooltipText(
    "wearable",
    state.wearable.status,
    state.wearable.batteryPct
  );
  const headphonesTooltip = getTooltipText(
    "headphones",
    state.headphones.status
  );

  return (
    <div className='flex items-center gap-2'>
      {/* Wearable Status */}
      <div
        className={`
          flex items-center justify-center w-6 h-6 rounded-full border
          ${getStatusColor(state.wearable.status)}
          transition-colors duration-200 cursor-help
        `}
        title={wearableTooltip}
        role='img'
        aria-label={wearableTooltip}
      >
        <Activity className='w-3 h-3' />
      </div>

      {/* Headphones Status */}
      <div
        className={`
          flex items-center justify-center w-6 h-6 rounded-full border
          ${getStatusColor(state.headphones.status)}
          transition-colors duration-200 cursor-help
        `}
        title={headphonesTooltip}
        role='img'
        aria-label={headphonesTooltip}
      >
        <Headphones className='w-3 h-3' />
      </div>
    </div>
  );
}
