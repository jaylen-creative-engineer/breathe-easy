"use client";

import React, { useState } from "react";
import { Bookmark, BookmarkCheck, Clock, Play } from "lucide-react";
import { WellnessContent } from "./WellnessData";
import { BreathingCard } from "./breathing-card/BreathingCard";
import { DeviceProvider, useDeviceState } from "./breathing-card/DeviceContext";
import { sampleBreathingCards } from "./breathing-card/sampleData";

interface WellnessCardsProps {
  content: WellnessContent[];
  toggleSaved: (contentId: string) => void;
}

function WellnessCardsContent({ content, toggleSaved }: WellnessCardsProps) {
  const { deviceState } = useDeviceState();
  const [savedBreathingCards, setSavedBreathingCards] = useState<Set<string>>(
    new Set(["breathing-1"])
  );

  const handleBreathingCardSave = (id: string, saved: boolean) => {
    setSavedBreathingCards((prev) => {
      const newSet = new Set(prev);
      if (saved) {
        newSet.add(id);
      } else {
        newSet.delete(id);
      }
      return newSet;
    });
  };

  const handleStart = (mode: "normal" | "audioOnly") => {
    console.log(`Starting breathing session in ${mode} mode`);
    // Here you would implement the actual session start logic
    alert(`Starting session in ${mode} mode!`);
  };

  const handleCustomize = (id: string) => {
    console.log(`Customizing breathing card ${id}`);
    // Here you would implement the customization logic
    alert(`Customizing session ${id}!`);
  };

  return (
    <div className='space-y-8'>
      {/* Enhanced Breathing Cards Section */}
      <div className='pb-4'>
        <div className='overflow-x-auto scrollbar-hide'>
          <div className='flex gap-6 pl-4 pr-4 min-w-max'>
            {sampleBreathingCards.map((cardData) => (
              <BreathingCard
                key={cardData.id}
                data={cardData}
                device={deviceState}
                saved={savedBreathingCards.has(cardData.id)}
                handlers={{
                  onStart: handleStart,
                  onCustomize: handleCustomize,
                  onSaveToggle: handleBreathingCardSave,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WellnessCards({
  content,
  toggleSaved,
}: WellnessCardsProps) {
  return (
    <DeviceProvider>
      <WellnessCardsContent content={content} toggleSaved={toggleSaved} />
    </DeviceProvider>
  );
}
