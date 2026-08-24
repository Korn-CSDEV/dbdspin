'use client';

import React, { useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useRouletteStore } from '@/stores/useRouletteStore';
import { useLanguageStore } from '@/stores/useLanguageStore';
import { TRANSLATIONS } from '@/data/translations';
import { WheelSpinner } from '@/components/roulette/WheelSpinner';
import { Dices, Sparkles } from 'lucide-react';

function RouletteContent() {
  const searchParams = useSearchParams();
  const { loadFromSeed, currentRoll, currentSeed } = useRouletteStore();
  const { lang } = useLanguageStore();
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const seedParam = searchParams.get('seed');
    if (seedParam && seedParam !== currentSeed) {
      loadFromSeed(seedParam);
    }
  }, [searchParams, currentSeed, loadFromSeed]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-zinc-800/80 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8A2BE2]/10 border border-[#8A2BE2]/30 text-purple-400 text-xs font-mono font-bold tracking-widest uppercase mb-2">
            <Sparkles className="w-3.5 h-3.5" /> {t.roulette.badge}
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white uppercase font-mono tracking-tight">
            {t.roulette.title}
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl mt-1">
            {t.roulette.subtitle}
          </p>
        </div>
      </div>

      {/* Main Wheel Spinner & Controls */}
      <WheelSpinner />
    </div>
  );
}

export default function RoulettePage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-zinc-400 font-mono">Loading Roulette of Chaos...</div>}>
      <RouletteContent />
    </Suspense>
  );
}
