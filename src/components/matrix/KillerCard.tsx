'use client';

import React from 'react';
import { Killer } from '@/types/dbd';
import { getTierColor, getDifficultyColor, cn } from '@/lib/utils';
import { Zap, Activity, Flame, Shield, ArrowRight, Sparkles } from 'lucide-react';
import { useLanguageStore } from '@/stores/useLanguageStore';
import { TRANSLATIONS } from '@/data/translations';
import Link from 'next/link';

interface KillerCardProps {
  killer: Killer;
  onSelect: (killer: Killer) => void;
  compact?: boolean;
}

export function KillerCard({ killer, onSelect, compact = false }: KillerCardProps) {
  const { lang } = useLanguageStore();
  const t = TRANSLATIONS[lang];
  const tierInfo = getTierColor(killer.tier);
  const diffClass = getDifficultyColor(killer.difficulty);

  return (
    <div
      onClick={() => onSelect(killer)}
      className="group relative rounded-xl bg-[#14161D] border border-[#FF4655]/15 hover:border-[#FF4655]/50 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-[0_0_25px_rgba(255,70,85,0.25)] hover:-translate-y-1 flex flex-col justify-between"
    >
      {/* Top Banner / Portrait Area */}
      <div className="relative h-44 w-full overflow-hidden rounded-t-xl bg-zinc-950">
        <img
          src={killer.portraitUrl}
          alt={killer.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14161D] via-[#14161D]/40 to-transparent" />

        {/* Tier Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span
            className={cn(
              'px-2.5 py-1 rounded-md text-xs font-black tracking-wider uppercase border shadow-md',
              tierInfo.badge,
              tierInfo.glow
            )}
          >
            Tier {killer.tier}
          </span>
          <span
            className={cn(
              'px-2 py-0.5 rounded-md text-[11px] font-semibold tracking-wide border',
              diffClass
            )}
          >
            {t.difficulties[killer.difficulty as keyof typeof t.difficulties] || killer.difficulty}
          </span>
        </div>

        {/* Speed & Terror Radius Pill */}
        <div className="absolute bottom-2 right-3 flex items-center gap-2 bg-black/75 backdrop-blur-md px-2 py-1 rounded-md border border-white/10 text-[11px] text-zinc-300 font-mono">
          <span className="flex items-center gap-1 text-amber-400 font-semibold" title="Movement Speed">
            <Zap className="w-3 h-3" /> {killer.movementSpeed} m/s
          </span>
          <span className="text-zinc-600">|</span>
          <span className="flex items-center gap-1 text-rose-400 font-semibold" title="Terror Radius">
            <Activity className="w-3 h-3" /> {killer.terrorRadius}m
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-baseline justify-between mb-1">
            <h3 className="font-extrabold text-base text-white group-hover:text-[#FF4655] transition-colors tracking-wide">
              {killer.alias}
            </h3>
            <span className="text-[11px] text-zinc-400 font-medium truncate max-w-[110px]">
              {killer.name}
            </span>
          </div>

          <p className="text-xs text-zinc-400 line-clamp-2 mb-3 leading-relaxed">
            <strong className="text-zinc-300 font-semibold">{killer.powerName}:</strong> {killer.powerDescription}
          </p>

          {/* Playstyle Tags */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {killer.playstyleTags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300 font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Teachable Preview with Mini Icons & Quick Action */}
        <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between relative">
          <div className="flex items-center gap-1.5">
            {killer.teachables.map((perk, idx) => (
              <div
                key={idx}
                className="relative group/mini cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(killer);
                }}
              >
                <div className="w-6 h-6 rotate-45 rounded bg-gradient-to-br from-[#701a75] to-[#2e1065] border border-purple-400/50 flex items-center justify-center overflow-hidden group-hover/mini:border-purple-300 group-hover/mini:scale-110 transition-transform">
                  {perk.icon ? (
                    <img src={perk.icon} alt={perk.name} className="-rotate-45 w-5 h-5 object-contain" />
                  ) : (
                    <span className="-rotate-45 text-[9px] font-bold text-purple-300">{perk.unlockPriority}</span>
                  )}
                </div>

                {/* Floating Non-Clipping Rich Tooltip */}
                <div
                  className={cn(
                    'invisible opacity-0 group-hover/mini:visible group-hover/mini:opacity-100 absolute bottom-full mb-3 w-64 p-3.5 rounded-xl bg-zinc-950/98 backdrop-blur-2xl border border-purple-500/60 shadow-[0_15px_40px_rgba(0,0,0,0.95)] transition-all duration-200 z-[999] pointer-events-none text-left',
                    idx === 0
                      ? 'left-0 sm:-left-2'
                      : idx === 2
                      ? 'right-0 left-auto sm:-right-2'
                      : 'left-1/2 -translate-x-1/2'
                  )}
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    {perk.icon && (
                      <div className="w-8 h-8 rotate-45 rounded bg-purple-950 border border-purple-400 flex items-center justify-center shrink-0 overflow-hidden">
                        <img src={perk.icon} alt={perk.name} className="-rotate-45 w-7 h-7 object-contain" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-extrabold text-xs text-white truncate">{perk.name}</h4>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-purple-600 text-white font-bold">
                          Tier {perk.unlockPriority}
                        </span>
                        <span className="text-[9px] text-zinc-400">• {perk.category}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-zinc-300 leading-snug border-t border-zinc-800/80 pt-1.5">
                    {perk.description}
                  </p>
                  <div
                    className={cn(
                      'absolute top-full border-6 border-transparent border-t-zinc-950/98',
                      idx === 0
                        ? 'left-3'
                        : idx === 2
                        ? 'right-3'
                        : 'left-1/2 -translate-x-1/2'
                    )}
                  />
                </div>
              </div>
            ))}
            <span className="text-[10px] text-zinc-400 font-medium ml-1">{t.common.teachables}</span>
          </div>

          <span className="text-xs font-semibold text-[#FF4655] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            {t.common.details} <ArrowRight className="w-3 h-3" />
          </span>
        </div>
      </div>
    </div>
  );
}
