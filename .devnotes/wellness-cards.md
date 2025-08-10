# Breathing Card – Developer Spec (v1)

**Owner:** Jaylen / Design Systems
**Audience:** Frontend / Mobile engineers
**Status:** Draft → Ready for Dev once API stubs are confirmed


---

## 0) Purpose & Goals

Enhance a single breathing card to surface more value **at a glance** with **depth on demand**, while staying low-noise and accessible.

**Primary outcomes**

* Faster **time‑to‑start**; fewer failed starts due to device issues.
* Clear **why/what/how**: outcome, technique, duration, difficulty.
* Visible **trust** (instructor), **progress** (streak/program), and **personalization** (Customize).

**Non-goals**

* Not a full program page. No long copy, charts, or comments.
* No in-card playback controls.


---

## 1) Information Architecture (3 tiers)

### Tier 0 — *Glance* (default, non-interactive height)

* **Title** + **Benefit line** (1 sentence): e.g., *“Reset in 5 minutes.”*
* **Outcome chip** *(one only)*: Calm now / Focus boost / Sleep ready
* **Meta**: Duration · **Difficulty dots (1–3)**
* **Device status dots**: Wearable • Headphones (green/amber/gray); tooltips on focus/hover
* **CTA**: **Start** (filled) and **Customize** (outline)
* Optional: **Recommended** pill

### Tier 1 — *Peek* (hover / long‑press)

* **Technique chip**: e.g., 4–7–8 / Box 4·4·4·4 / Resonant 6/min
* **Last session micro-metric**: Nasal % · Cadence %
* **Avatar with progress ring** (program progress or streak)
* **Battery tooltip**: if wearable shown, expose remaining time

### Tier 2 — *Expand* (tap card → bottom sheet or modal)

* **Instructor** (+ credentials and rating count)
* **What to expect** (max 2 bullets, ≤12 words each)
* **Contraindications** (collapsible note)
* **Music overlay preset** (last used)
* **Actions**: Start / Start Silent / Schedule / Save


---

## 2) Interaction Model

```mermaid
flowchart LR
  Collapsed((Glance))
  Peek[Peek]
  Expanded[[Expanded Sheet]]
  Error{{Device Issue}}
  SessionStart((Session Start))

  Collapsed -- hover/long-press --> Peek
  Collapsed -- tap title/area --> Expanded
  Peek -- release --> Collapsed
  Peek -- tap Customize --> Expanded
  Collapsed -- tap Start (devices OK) --> SessionStart
  Collapsed -- tap Start (missing device) --> Error
  Error -- "Audio-only" --> SessionStart
  Error -- Fix --> Collapsed
```

**States**: `glance | peek | expanded | error`

**Motion**

* Card elevation +8 → +12 on Peek (200ms ease-out).
* Device dot transition gray→green (200ms).
* Progress ring sweep on hover (600ms). No infinite loops.

**Mobile long‑press**

* 320ms press opens Peek; release returns to Glance.


---

## 3) Visual Specs

* Card padding: 20–24px; corner radius: 18–20px; gap: 8px grid.
* Chips row max 3 visible chips; overflow shows `+N`.
* **CTA hierarchy**: Start (filled), Customize (outline). Min width 140px.
* **Device dots** (12–14px):
  * `ok` = green; `warn` = amber; `off` = gray.
  * Labels: “Wearable ready, 78% battery”, “Headphones not connected”.
* Difficulty dots: 3 hollow circles; fill count by level.
* Contrast ≥ 4.5:1 for text and critical indicators.

**Design tokens**

```ts
// tailwind-style tokens (example)
colors.outcome.calm = 'var(--chip-calm)'
colors.device.ok = 'var(--device-ok)'
colors.device.warn = 'var(--device-warn)'
colors.device.off = 'var(--device-off)'
shadow.card = '0 8px 24px rgba(0,0,0,.24)'
```


---

## 4) Component Architecture

```
BreathingCard
├─ Header
│  ├─ AvatarWithProgress (instructor)
│  └─ SaveButton
├─ Title
├─ BenefitLine
├─ ChipsRow
│  ├─ OutcomeChip   (Tier 0)
│  ├─ TechniqueChip (Tier 1)
│  └─ TagChip(s)    (optional)
├─ MetaRow
│  ├─ Duration
│  ├─ DifficultyDots
│  └─ DeviceStatusDots (Wearable, Headphones)
├─ CTAGroup
│  ├─ StartButton
│  └─ CustomizeButton
└─ ExpandedSheet (Tier 2)
```

### Core props (TypeScript)

```ts
export type DeviceStatus = 'ok' | 'warn' | 'off';

export interface DeviceState {
  wearable: { status: DeviceStatus; batteryPct?: number; sealOk?: boolean };
  headphones: { status: DeviceStatus };
}

export interface Instructor {
  id: string; name: string; avatarUrl: string; credential?: string;
  rating?: { value: number; count: number };
}

export interface LastMetrics { nasalPct?: number; cadenceAdherencePct?: number; }

export interface BreathingCardData {
  id: string;
  title: string;                      // "Breathing Space"
  benefit: string;                    // "Reset in 5 minutes"
  outcome: 'calm' | 'focus' | 'sleep';
  durationMin: number;                // 5
  difficulty: 1 | 2 | 3;
  technique?: 'box' | '478' | 'resonant' | 'custom';
  tags?: string[];                    // ['Quick']
  recommended?: boolean;
  instructor: Instructor;
  last?: LastMetrics;
}

export interface BreathingCardHandlers {
  onStart: (mode: 'normal' | 'audioOnly') => void;
  onCustomize: (id: string) => void;
  onSaveToggle?: (id: string, saved: boolean) => void;
}
```


---

## 5) API & Data Contracts

**Device service**

* Hook: `useDeviceState()` → `DeviceState`
* Emits changes on connect/disconnect, battery, seal quality.

**Content service**

* `GET /cards/:id` → `BreathingCardData`
* `GET /instructors/:id` → `Instructor`

**Analytics**

* `track('card_start', { id, deviceOk: boolean, audioOnly: boolean })`
* `track('card_peek', { id })`
* `track('card_customize', { id })`
* `track('card_error', { id, reason })`


---

## 6) Reference Implementation (React + TypeScript + Tailwind + shadcn/ui)

> This is a **starter**; wire to real services.

```tsx
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Bookmark, Headphones, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

import type { BreathingCardData, DeviceState } from './types';

type Props = {
  data: BreathingCardData;
  device: DeviceState;
  saved?: boolean;
  handlers: {
    onStart: (mode: 'normal' | 'audioOnly') => void;
    onCustomize: (id: string) => void;
    onSaveToggle?: (id: string, saved: boolean) => void;
  };
};

export function BreathingCard({ data, device, saved, handlers }: Props) {
  const [state, setState] = useState<'glance'|'peek'|'expanded'|'error'>('glance');

  const deviceOk = device.wearable.status === 'ok' && device.headphones.status === 'ok';

  function handleStart(){
    if (deviceOk) return handlers.onStart('normal');
    setState('error');
  }

  function handleAudioOnly(){
    handlers.onStart('audioOnly');
    setState('glance');
  }

  return (
    <motion.div
      onMouseEnter={() => setState('peek')}
      onMouseLeave={() => setState('glance')}
      onTouchStart={() => setState('peek')}
      onTouchEnd={() => setState('glance')}
      className="rounded-2xl p-6 bg-card/70 backdrop-blur-xl shadow-xl border border-white/10 w-[360px]"
      aria-label={`${data.title} — ${data.benefit}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <AvatarWithProgress instructor={data.instructor} progress={computeProgress(data)} />
        <button
          aria-pressed={saved}
          onClick={() => handlers.onSaveToggle?.(data.id, !saved)}
          className="p-2 rounded-xl hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-white/20"
        >
          <Bookmark className={saved ? 'fill-white/90' : ''} />
          <span className="sr-only">{saved ? 'Unsave' : 'Save'}</span>
        </button>
      </div>

      {/* Title & Benefit */}
      <h3 className="mt-3 text-xl font-semibold tracking-tight">{data.title}</h3>
      <p className="text-sm text-white/70">{data.benefit}</p>

      {/* Chips */}
      <div className="mt-3 flex flex-wrap gap-2">
        <OutcomeChip outcome={data.outcome} />
        {state !== 'glance' && data.technique && (
          <TechniqueChip technique={data.technique} />
        )}
        {data.tags?.slice(0, 1).map(tag => (<TagChip key={tag} label={tag}/>))}
      </div>

      {/* Meta */}
      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-3 text-sm text-white/80">
          <span>{data.durationMin} min</span>
          <DifficultyDots level={data.difficulty} />
        </div>
        <DeviceStatusDots state={device} />
      </div>

      {/* CTA */}
      <div className="mt-5 flex items-center gap-3">
        <Button className="flex-1" onClick={handleStart}>Start</Button>
        <Button variant="outline" className="flex-1" onClick={() => handlers.onCustomize(data.id)}>Customize</Button>
      </div>

      {/* Peek-only micro metrics */}
      {state !== 'glance' && data.last && (
        <div className="mt-3 text-xs text-white/60">
          Nasal {Math.round(data.last.nasalPct ?? 0)}% · Cadence {Math.round(data.last.cadenceAdherencePct ?? 0)}%
        </div>
      )}

      {/* Error sheet */}
      {state === 'error' && (
        <div role="dialog" aria-modal className="mt-4 p-3 rounded-xl bg-white/5 border border-white/10">
          <p className="text-sm">A device is missing. Start in audio-only mode or fix connections.</p>
          <div className="mt-3 flex gap-2">
            <Button onClick={handleAudioOnly}>Start (Audio-only)</Button>
            <Button variant="outline" onClick={() => setState('glance')}>Fix</Button>
          </div>
        </div>
      )}
    </motion.div>
  );
}
```

*(Stub components* `AvatarWithProgress`, `OutcomeChip`, `TechniqueChip`, `TagChip`, `DifficultyDots`, `DeviceStatusDots` should live in `/components/card/` with Storybook stories.)


---

## 11) Implementation Steps (I/U/O)


1. **Scaffold components** *(Input: design tokens; Use: shadcn/ui; Output: stories)*
2. **Wire device context** *(Input: BLE & audio services; Use:* `useDeviceState`; Output: mock + real)
3. **Implement state machine** *(Input: interaction spec; Use: framer‑motion; Output: hover/press transitions)*


---

## 12) Open Questions

* Should “Recommended” be driven by a ranking score or a boolean feature flag?
* Do we expose *ratings* number on Glance, or keep it only in Expanded?
* Confirm copy for device error reasons (tone: kind, actionable).


---

## 13) Acceptance Criteria (Definition of Done)

* Card meets IA for all three tiers.
* Device gating prevents >90% of failed starts; audio‑only path available.


---

### Appendix A — Device Dots mapping

| Condition | Wearable | Headphones | Tooltip |
|----|----|----|----|
| All good | ok | ok | “Wearable ready (78%). Headphones connected.” |
| Low battery | warn (≤15%) | ok | “Wearable low battery (12%). Good for \~1 session.” |
| Not found | off | ok | “Wearable not found. Start audio‑only or connect.” |
| Both missing | off | off | “Devices not connected. Audio‑only available.” |

### Appendix B — Difficulty dots

* 1: beginner; 2: intermediate; 3: advanced. Tooltip on focus.

### Appendix C — Copy tokens

* Benefit: "Reset in 5 minutes" | "Wind down in 10" | "Sharpen focus fast".
* Outcome chip: Calm now | Focus Alboost | Sleep ready.


