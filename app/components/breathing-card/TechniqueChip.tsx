import React from "react";

interface TechniqueChipProps {
  technique: "box" | "478" | "resonant" | "custom";
}

const techniqueConfig = {
  box: {
    label: "Box 4·4·4·4",
    description: "Equal breathing pattern",
  },
  "478": {
    label: "4-7-8",
    description: "Relaxing breath technique",
  },
  resonant: {
    label: "Resonant 6/min",
    description: "Heart rate variability",
  },
  custom: {
    label: "Custom",
    description: "Personalized pattern",
  },
};

export function TechniqueChip({ technique }: TechniqueChipProps) {
  const config = techniqueConfig[technique];

  return (
    <div
      className='
      inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full 
      bg-white/10 border border-white/20 text-white/90
      backdrop-blur-sm text-xs font-medium
    '
      title={config.description}
    >
      <div className='w-2 h-2 rounded-full bg-white/60'></div>
      <span>{config.label}</span>
    </div>
  );
}
