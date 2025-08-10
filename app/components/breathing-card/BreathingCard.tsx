"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { BreathingCardProps, CardState } from "./types";
import { AvatarWithProgress } from "./AvatarWithProgress";
import { OutcomeChip } from "./OutcomeChip";
import { TechniqueChip } from "./TechniqueChip";
import { TagChip } from "./TagChip";
import { DifficultyDots } from "./DifficultyDots";
import { DeviceStatusDots } from "./DeviceStatusDots";

export function BreathingCard({
  data,
  device,
  saved = false,
  handlers,
}: BreathingCardProps) {
  const [state, setState] = useState<CardState>("glance");

  const deviceOk =
    device.wearable.status === "ok" && device.headphones.status === "ok";

  function handleStart() {
    if (deviceOk) return handlers.onStart("normal");
    setState("error");
  }

  function handleAudioOnly() {
    handlers.onStart("audioOnly");
    setState("glance");
  }

  function handleMouseEnter() {
    if (state === "glance") setState("peek");
  }

  function handleMouseLeave() {
    if (state === "peek") setState("glance");
  }

  function handleTouchStart() {
    if (state === "glance") setState("peek");
  }

  function handleTouchEnd() {
    if (state === "peek") setState("glance");
  }

  const cardVariants = {
    glance: {
      scale: 1,
      boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
    },
    peek: {
      scale: 1.02,
      boxShadow: "0 12px 40px rgba(0,0,0,0.4)",
    },
  };

  return (
    <motion.div
      variants={cardVariants}
      animate={state === "peek" ? "peek" : "glance"}
      transition={{ duration: 0.2, ease: "easeOut" }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className='rounded-2xl p-6 bg-black/20 backdrop-blur-xl border border-white/10 w-[360px] flex-shrink-0 cursor-pointer'
      aria-label={`${data.title} — ${data.benefit}`}
      role='article'
    >
      {/* Header */}
      <div className='flex items-start justify-between mb-4'>
        <AvatarWithProgress
          instructor={data.instructor}
          progress={data.programProgress}
          streak={data.streak}
        />
        <div className='flex items-start gap-2'>
          <button
            aria-pressed={saved}
            onClick={(e) => {
              e.stopPropagation();
              handlers.onSaveToggle?.(data.id, !saved);
            }}
            className='p-2 rounded-xl hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-white/20 transition-colors duration-200'
          >
            {saved ? (
              <BookmarkCheck className='w-5 h-5 text-white/90' />
            ) : (
              <Bookmark className='w-5 h-5 text-white/70' />
            )}
            <span className='sr-only'>{saved ? "Unsave" : "Save"}</span>
          </button>
        </div>
      </div>

      {/* Title & Benefit */}
      <h3 className='text-xl font-semibold tracking-tight text-white mb-2'>
        {data.title}
      </h3>
      <p className='text-sm text-white/70 mb-4'>{data.benefit}</p>

      {/* Chips */}
      <div className='flex flex-wrap gap-2 mb-4'>
        <OutcomeChip outcome={data.outcome} />
        {state !== "glance" && data.technique && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2, delay: 0.1 }}
          >
            <TechniqueChip technique={data.technique} />
          </motion.div>
        )}
        {data.tags?.slice(0, state === "glance" ? 1 : 2).map((tag) => (
          <TagChip key={tag} label={tag} />
        ))}
        {data.tags && data.tags.length > (state === "glance" ? 1 : 2) && (
          <TagChip
            label={`+${data.tags.length - (state === "glance" ? 1 : 2)}`}
          />
        )}
      </div>

      {/* Meta */}
      <div className='flex items-center justify-between mb-5'>
        <div className='flex items-center gap-3 text-sm text-white/80'>
          <span>{data.durationMin} min</span>
          <DifficultyDots level={data.difficulty} />
        </div>
        <DeviceStatusDots state={device} />
      </div>

      {/* Peek-only micro metrics */}
      {state !== "glance" && data.last && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, delay: 0.1 }}
          className='mb-4 text-xs text-white/60'
        >
          Last session: Nasal {Math.round(data.last.nasalPct ?? 0)}% · Cadence{" "}
          {Math.round(data.last.cadenceAdherencePct ?? 0)}%
        </motion.div>
      )}

      {/* CTA */}
      <div className='flex items-center gap-3'>
        <button
          className='flex-1 px-6 py-3 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25 text-white font-semibold hover:bg-white/20 hover:border-white/30 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all duration-200 shadow-[0_4px_16px_rgba(255,255,255,0.1)]'
          onClick={(e) => {
            e.stopPropagation();
            handleStart();
          }}
        >
          Start
        </button>
        <button
          className='flex-1 px-6 py-3 rounded-2xl bg-transparent border border-white/25 text-white font-semibold hover:bg-white/5 hover:border-white/30 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all duration-200'
          onClick={(e) => {
            e.stopPropagation();
            handlers.onCustomize(data.id);
          }}
        >
          Customize
        </button>
      </div>

      {/* Error sheet */}
      {state === "error" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          role='dialog'
          aria-modal='true'
          className='mt-4 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm'
        >
          <p className='text-sm text-white/90 mb-3'>
            A device is missing. Start in audio-only mode or fix connections.
          </p>
          <div className='flex gap-2'>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleAudioOnly();
              }}
              className='px-4 py-2 rounded-lg bg-white/15 border border-white/25 text-white text-sm font-medium hover:bg-white/20 transition-colors duration-200'
            >
              Start (Audio-only)
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setState("glance");
              }}
              className='px-4 py-2 rounded-lg bg-transparent border border-white/25 text-white text-sm font-medium hover:bg-white/5 transition-colors duration-200'
            >
              Fix
            </button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
