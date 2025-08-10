import React from "react";

interface OutcomeChipProps {
  outcome: "calm" | "focus" | "sleep";
}

const outcomeConfig = {
  calm: {
    label: "Calm now",
    icon: "🌊",
    bgColor: "bg-blue-500/20",
    borderColor: "border-blue-400/30",
    textColor: "text-blue-200",
  },
  focus: {
    label: "Focus boost",
    icon: "🎯",
    bgColor: "bg-orange-500/20",
    borderColor: "border-orange-400/30",
    textColor: "text-orange-200",
  },
  sleep: {
    label: "Sleep ready",
    icon: "🌙",
    bgColor: "bg-purple-500/20",
    borderColor: "border-purple-400/30",
    textColor: "text-purple-200",
  },
};

export function OutcomeChip({ outcome }: OutcomeChipProps) {
  const config = outcomeConfig[outcome];

  return (
    <div
      className={`
      inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full 
      ${config.bgColor} ${config.borderColor} ${config.textColor}
      border backdrop-blur-sm text-xs font-medium
    `}
    >
      <span className='text-sm'>{config.icon}</span>
      <span>{config.label}</span>
    </div>
  );
}
