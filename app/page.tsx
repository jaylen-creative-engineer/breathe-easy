"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import WellnessCards from "./components/WellnessCards";
import { wellnessContent, WellnessContent } from "./components/WellnessData";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [content, setContent] = useState<WellnessContent[]>(wellnessContent);

  const toggleSaved = (contentId: string) => {
    setContent(
      content.map((item) =>
        item.id === contentId ? { ...item, saved: !item.saved } : item
      )
    );
  };

  return (
    <div className='min-h-screen relative overflow-hidden'>
      {/* Background video */}
      <video
        className='absolute inset-0 -z-10 h-full w-full object-cover'
        src='/videos/nature_waterfall.mp4'
        autoPlay
        muted
        loop
        playsInline
        preload='auto'
        poster='https://images.pexels.com/photos/1005058/pexels-photo-1005058.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop'
      />

      {/* Overlay for better contrast */}
      <div className='absolute inset-0 bg-gradient-to-br from-black/80 via-black/30 to-black/65' />

      {/* Main Content Container */}
      <div className='relative z-10 min-h-screen flex flex-col'>
        {/* Header Section - Centered */}
        <div className='flex-1 flex items-center justify-center px-4'>
          <div className='flex flex-col items-center text-center max-w-4xl w-full'>
            {/* Clean Header */}
            <h1 className='text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight'>
              Breathe Easy
            </h1>

            {/* Subheader */}
            <p className='text-xl md:text-2xl text-white/80 mb-12 max-w-2xl leading-relaxed'>
              Find your inner peace with guided meditation and mindfulness
            </p>

            {/* Glass Morphism Search Input */}
            <div className='relative w-full max-w-2xl'>
              <div className='relative'>
                <Search className='absolute left-6 top-1/2 transform -translate-y-1/2 text-white/60 w-6 h-6' />
                <input
                  type='text'
                  placeholder='Search for meditation, instructors, or topics...'
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className='w-full pl-8 pr-5 py-2.5 text-lg text-white placeholder-white/60 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-white/30 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.3)]'
                />
              </div>
            </div>
          </div>
        </div>

        {/* Wellness Cards */}
        <div className='pb-8'>
          <WellnessCards content={content} toggleSaved={toggleSaved} />
        </div>
      </div>
    </div>
  );
}
