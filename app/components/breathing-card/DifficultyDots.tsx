import React from "react";

interface DifficultyDotsProps {
  level: 1 | 2 | 3;
}

const difficultyLabels = {
  1: "Beginner",
  2: "Intermediate",
  3: "Advanced",
};

export function DifficultyDots({ level }: DifficultyDotsProps) {
  return (
    <div
      className='flex items-center gap-1'
      title={difficultyLabels[level]}
      role='img'
      aria-label={`Difficulty: ${difficultyLabels[level]}`}
    >
      {[1, 2, 3].map((dot) => (
        <div
          key={dot}
          className={`
            w-2 h-2 rounded-full border border-white/40
            ${dot <= level ? "bg-white/80" : "bg-transparent"}
            transition-colors duration-200
          `}
        />
      ))}
    </div>
  );
}
