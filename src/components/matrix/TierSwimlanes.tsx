'use client';

import React from 'react';
import { Killer, KillerTier } from '@/types/dbd';
import { getTierColor, cn } from '@/lib/utils';
import { KillerCard } from './KillerCard';

interface TierSwimlanesProps {
  killers: Killer[];
  onSelectKiller: (killer: Killer) => void;
}

const TIERS: KillerTier[] = ['S', 'A', 'B', 'C', 'D'];

export function TierSwimlanes({ killers, onSelectKiller }: TierSwimlanesProps) {
  return (
    <div className="space-y-8">
      {TIERS.map((tier) => {
        const tierKillers = killers.filter((k) => k.tier === tier);
        if (tierKillers.length === 0) return null;

        const tierInfo = getTierColor(tier);

        return (
          <div
            key={tier}
            className="rounded-2xl bg-[#14161D]/80 border border-zinc-800 p-5 shadow-lg relative overflow-hidden"
          >
            {/* Tier Header */}
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-zinc-800">
              <span
                className={cn(
                  'w-10 h-10 rounded-xl flex items-center justify-center font-black text-xl border shadow-lg',
                  tierInfo.badge,
                  tierInfo.glow
                )}
              >
                {tier}
              </span>
              <div>
                <h3 className="font-extrabold text-white text-base tracking-wide">
                  {tier === 'S' && 'Apex Overlords (S-Tier)'}
                  {tier === 'A' && 'High Lethality Threats (A-Tier)'}
                  {tier === 'B' && 'Solid Contenders (B-Tier)'}
                  {tier === 'C' && 'Situational Specialists (C-Tier)'}
                  {tier === 'D' && 'Uphill Battles (D-Tier)'}
                </h3>
                <p className="text-xs text-zinc-400">
                  {tierKillers.length} Killer{tierKillers.length > 1 ? 's' : ''} in this tier
                </p>
              </div>
            </div>

            {/* Killer Cards Grid for this Tier */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {tierKillers.map((killer) => (
                <KillerCard key={killer.id} killer={killer} onSelect={onSelectKiller} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
