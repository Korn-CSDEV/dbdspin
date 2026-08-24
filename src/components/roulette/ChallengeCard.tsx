'use client';

import React from 'react';
import { StreamerChallenge } from '@/types/dbd';
import { Skull, AlertOctagon, Flame, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChallengeCardProps {
  challenge: StreamerChallenge;
}

export function ChallengeCard({ challenge }: ChallengeCardProps) {
  const getDifficultyBadge = (level: string) => {
    switch (level) {
      case 'Impossible':
        return 'bg-purple-600/30 text-purple-300 border-purple-500 animate-pulse';
      case 'Nightmare':
        return 'bg-red-600/30 text-red-300 border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]';
      case 'Grueling':
        return 'bg-orange-600/30 text-orange-300 border-orange-500';
      case 'Merciful':
      default:
        return 'bg-emerald-600/30 text-emerald-300 border-emerald-500';
    }
  };

  return (
    <div className="rounded-2xl bg-gradient-to-br from-[#1E222D] to-[#14161D] border-2 border-red-500/50 p-5 shadow-[0_0_30px_rgba(255,70,85,0.25)] relative overflow-hidden">
      {/* Top Banner */}
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-red-500/20 text-red-400 border border-red-500/40">
            <AlertOctagon className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#FF4655] font-bold block">
              Streamer Handicap Active
            </span>
            <h3 className="text-base sm:text-lg font-black text-white">{challenge.title}</h3>
          </div>
        </div>

        <span
          className={cn(
            'px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider border shadow-md',
            getDifficultyBadge(challenge.difficultyLevel)
          )}
        >
          {challenge.difficultyLevel}
        </span>
      </div>

      {/* Rule Text */}
      <div className="bg-black/60 rounded-xl p-4 border border-red-500/20">
        <p className="text-sm font-semibold text-zinc-200 leading-relaxed font-mono">
          &quot;{challenge.ruleText}&quot;
        </p>
      </div>

      <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-400">
        <span className="flex items-center gap-1 font-medium">
          <Skull className="w-3.5 h-3.5 text-red-400" /> Category: {challenge.category}
        </span>
        <span className="font-mono text-zinc-500">Trial Modifier Rule</span>
      </div>
    </div>
  );
}
