import React from "react";

interface TagChipProps {
  label: string;
}

export function TagChip({ label }: TagChipProps) {
  return (
    <div
      className='
      inline-flex items-center px-2.5 py-1 rounded-full 
      bg-white/5 border border-white/15 text-white/70
      backdrop-blur-sm text-xs font-medium
    '
    >
      {label}
    </div>
  );
}
