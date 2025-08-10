import React from "react";
import { Category } from "./WellnessData";

interface NavigationPillsProps {
  activeTab: Category;
  setActiveTab: (tab: Category) => void;
}

export default function NavigationPills({
  activeTab,
  setActiveTab,
}: NavigationPillsProps) {
  return (
    <div className='fixed bottom-0 left-0 right-0 z-20 p-4'>
      <div className='max-w-md mx-auto'>
        <div className='backdrop-blur-xl bg-black/40 border border-white/20 rounded-2xl p-2 shadow-[0_8px_32px_rgba(0,0,0,0.4)]'>
          <div className='flex gap-1'>
            {(["Recent", "Focus", "Calm", "Sleep"] as Category[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  activeTab === tab
                    ? "bg-white/20 text-white shadow-[0_2px_8px_rgba(255,255,255,0.1)]"
                    : "text-white/60 hover:text-white/80 hover:bg-white/5"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
