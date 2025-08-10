import React from "react";
import { Instructor } from "./types";

interface AvatarWithProgressProps {
  instructor: Instructor;
  progress?: number; // 0-100 for progress ring
  streak?: number;
}

export function AvatarWithProgress({
  instructor,
  progress = 0,
  streak,
}: AvatarWithProgressProps) {
  const circumference = 2 * Math.PI * 18; // radius = 18
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className='relative flex items-center gap-3'>
      {/* Avatar with Progress Ring */}
      <div className='relative'>
        <svg className='w-12 h-12 transform -rotate-90' viewBox='0 0 40 40'>
          {/* Background circle */}
          <circle
            cx='20'
            cy='20'
            r='18'
            stroke='rgba(255,255,255,0.2)'
            strokeWidth='2'
            fill='none'
          />
          {/* Progress circle */}
          {progress > 0 && (
            <circle
              cx='20'
              cy='20'
              r='18'
              stroke='rgba(255,255,255,0.8)'
              strokeWidth='2'
              fill='none'
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap='round'
              className='transition-all duration-600 ease-out'
            />
          )}
        </svg>

        {/* Avatar */}
        <div className='absolute inset-1 rounded-full overflow-hidden bg-white/10 backdrop-blur-sm border border-white/20'>
          {instructor.avatarUrl ? (
            <img
              src={instructor.avatarUrl}
              alt={instructor.name}
              className='w-full h-full object-cover'
            />
          ) : (
            <div className='w-full h-full flex items-center justify-center text-white text-sm font-medium bg-gradient-to-br from-white/20 to-white/10'>
              {instructor.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()}
            </div>
          )}
        </div>
      </div>

      {/* Instructor Info */}
      <div className='min-w-0'>
        <div className='text-white text-sm font-medium truncate'>
          {instructor.name}
        </div>
        {instructor.credential && (
          <div className='text-white/60 text-xs truncate'>
            {instructor.credential}
          </div>
        )}
        {streak !== undefined && streak > 0 && (
          <div className='text-white/80 text-xs flex items-center gap-1 mt-0.5'>
            <span className='text-orange-400'>🔥</span>
            <span>{streak} day streak</span>
          </div>
        )}
        {instructor.rating && (
          <div className='text-white/60 text-xs flex items-center gap-1 mt-0.5'>
            <span className='text-yellow-400'>⭐</span>
            <span>
              {instructor.rating.value.toFixed(1)} ({instructor.rating.count})
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
