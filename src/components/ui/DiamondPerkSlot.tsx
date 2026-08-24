'use client';

import React from 'react';
import { Perk } from '@/types/dbd';
import { getRarityColor, getCategoryBadge, cn } from '@/lib/utils';
import { Lock, Unlock, X, Plus, Sparkles, Shield, Eye, Flame, Wrench, Skull } from 'lucide-react';
import { useLanguageStore } from '@/stores/useLanguageStore';
import { TRANSLATIONS } from '@/data/translations';

interface DiamondPerkSlotProps {
  perk: Perk | null;
  slotIndex: number;
  isLocked?: boolean;
  onToggleLock?: () => void;
  onClick?: () => void;
  onRemove?: () => void;
  size?: 'sm' | 'md' | 'lg';
  showCategoryBadge?: boolean;
  disabled?: boolean;
}

export function DiamondPerkSlot({
  perk,
  slotIndex,
  isLocked = false,
  onToggleLock,
  onClick,
  onRemove,
  size = 'md',
  showCategoryBadge = true,
  disabled = false,
}: DiamondPerkSlotProps) {
  const { lang } = useLanguageStore();
  const t = TRANSLATIONS[lang];

  const rarityInfo = perk ? getRarityColor(perk.rarity) : null;
  const categoryInfo = perk ? getCategoryBadge(perk.category) : null;

  const sizeClasses = {
    sm: { container: 'w-16 h-16', outer: 'w-12 h-12', icon: 'w-5 h-5', text: 'text-xs' },
    md: { container: 'w-24 h-24', outer: 'w-16 h-16', icon: 'w-7 h-7', text: 'text-sm' },
    lg: { container: 'w-28 h-28', outer: 'w-20 h-20', icon: 'w-9 h-9', text: 'text-base' },
  }[size];

  const getCategoryIcon = (category?: string) => {
    switch (category) {
      case 'Slowdown':
        return <Shield className="w-3 h-3 text-amber-400" />;
      case 'Info':
        return <Eye className="w-3 h-3 text-cyan-400" />;
      case 'Chase':
        return <Flame className="w-3 h-3 text-rose-400" />;
      case 'Utility':
        return <Wrench className="w-3 h-3 text-purple-400" />;
      case 'Endgame':
        return <Skull className="w-3 h-3 text-red-500" />;
      default:
        return <Sparkles className="w-3 h-3 text-slate-400" />;
    }
  };

  return (
    <div className="flex flex-col items-center group relative">
      {/* 45-degree Diamond Container */}
      <div className={cn('relative flex items-center justify-center', sizeClasses.container)}>
        <button
          type="button"
          disabled={disabled}
          onClick={onClick}
          className={cn(
            'transform rotate-45 rounded-lg flex items-center justify-center transition-all duration-300 relative cursor-pointer',
            sizeClasses.outer,
            perk
              ? `${rarityInfo?.bg} border-2 ${rarityInfo?.border} shadow-lg hover:scale-105`
              : 'bg-[#14161D]/80 border-2 border-dashed border-zinc-700/60 hover:border-[#FF4655]/60 hover:bg-[#1E222D]'
          )}
          style={{
            boxShadow: perk ? `0 0 16px ${rarityInfo?.glow}` : 'none',
          }}
        >
          {/* Inner Counter-Rotated Content (-45deg) */}
          <div className="transform -rotate-45 flex flex-col items-center justify-center p-1 text-center select-none w-full h-full">
            {perk ? (
              <div className="flex flex-col items-center justify-center w-full h-full">
                {perk.iconUrl ? (
                  <img
                    src={perk.iconUrl}
                    alt={perk.name}
                    className="w-full h-full object-contain p-0.5"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                ) : (
                  <>
                    <div className="p-1 rounded-full bg-black/50 mb-0.5 border border-white/10">
                      {getCategoryIcon(perk.category)}
                    </div>
                    <span className="font-bold tracking-wider text-[10px] text-white/90 leading-tight line-clamp-1 max-w-[42px] uppercase">
                      {perk.name
                        .split(' ')
                        .map((w) => w[0])
                        .join('')
                        .slice(0, 3)}
                    </span>
                  </>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center text-zinc-500 group-hover:text-[#FF4655] transition-colors">
                <Plus className={cn(sizeClasses.icon, 'opacity-70')} />
                <span className="text-[9px] font-medium tracking-tight">Slot {slotIndex + 1}</span>
              </div>
            )}
          </div>
        </button>

        {/* Lock Button (for Roulette) */}
        {onToggleLock && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleLock();
            }}
            className={cn(
              'absolute -top-1 -right-1 z-20 p-1 rounded-full border transition-all shadow-md cursor-pointer',
              isLocked
                ? 'bg-amber-500/20 border-amber-500 text-amber-400'
                : 'bg-zinc-900/90 border-zinc-700 text-zinc-400 hover:text-white'
            )}
            title={isLocked ? 'Slot Locked' : 'Lock Slot'}
          >
            {isLocked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
          </button>
        )}

        {/* Remove Button */}
        {perk && onRemove && !onToggleLock && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
            className="absolute -top-1 -right-1 z-20 p-1 rounded-full bg-red-950/80 border border-red-500/50 text-red-400 hover:bg-red-600 hover:text-white transition-all shadow-md opacity-0 group-hover:opacity-100 cursor-pointer"
            title="Remove Perk"
          >
            <X className="w-3 h-3" />
          </button>
        )}

        {/* Rich Hover Card Popover Tooltip for Perk */}
        {perk && (
          <div
            className={cn(
              'invisible opacity-0 group-hover:visible group-hover:opacity-100 absolute bottom-full mb-3 w-72 sm:w-80 p-4 rounded-xl bg-zinc-950/98 backdrop-blur-2xl border border-purple-500/60 shadow-[0_15px_40px_rgba(0,0,0,0.95)] transition-all duration-200 z-[999] pointer-events-none text-left',
              slotIndex === 0
                ? 'left-0 sm:-left-4'
                : slotIndex === 3
                ? 'right-0 left-auto sm:-right-4'
                : 'left-1/2 -translate-x-1/2'
            )}
          >
            <div className="flex items-start gap-3 mb-2.5">
              {perk.iconUrl && (
                <div className="w-12 h-12 rotate-45 rounded-lg bg-gradient-to-br from-[#701a75] to-[#2e1065] border border-purple-400 flex items-center justify-center shrink-0 overflow-hidden shadow-inner">
                  <img
                    src={perk.iconUrl}
                    alt={perk.name}
                    className="-rotate-45 w-10 h-10 object-contain filter brightness-110"
                  />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <h4 className="font-black text-sm text-white tracking-wide">{perk.name}</h4>
                <p className="text-[10px] text-zinc-400">{perk.killerName || (lang === 'th' ? 'เปิร์คทั่วไป (General)' : 'General Perk')}</p>
                <div className="flex items-center gap-1.5 mt-1">
                  {categoryInfo && (
                    <span
                      className={cn(
                        'text-[10px] px-2 py-0.5 rounded-full border font-semibold',
                        categoryInfo.bg,
                        categoryInfo.color,
                        categoryInfo.border
                      )}
                    >
                      {t.categories[perk.category as keyof typeof t.categories] || perk.category}
                    </span>
                  )}
                  {rarityInfo && (
                    <span className={cn('text-[10px] px-2 py-0.5 rounded font-bold uppercase', rarityInfo.text)}>
                      {perk.rarity}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed border-t border-zinc-800 pt-2 font-normal">
              {perk.description}
            </p>

            {perk.synergyTags && perk.synergyTags.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2.5 pt-2 border-t border-zinc-800/80">
                {perk.synergyTags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[9px] px-1.5 py-0.5 rounded bg-purple-950/60 border border-purple-500/30 text-purple-300 font-medium"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Tooltip Arrow */}
            <div
              className={cn(
                'absolute top-full border-8 border-transparent border-t-zinc-950/98',
                slotIndex === 0
                  ? 'left-8'
                  : slotIndex === 3
                  ? 'right-8'
                  : 'left-1/2 -translate-x-1/2'
              )}
            />
          </div>
        )}
      </div>

      {/* Perk Name & Category Badge */}
      {perk && (
        <div className="mt-1 text-center max-w-[110px]">
          <p className="text-xs font-semibold text-zinc-200 line-clamp-1 truncate" title={perk.name}>
            {perk.name}
          </p>
          {showCategoryBadge && categoryInfo && (
            <span
              className={cn(
                'inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full border font-medium mt-0.5',
                categoryInfo.bg,
                categoryInfo.color,
                categoryInfo.border
              )}
            >
              {t.categories[perk.category as keyof typeof t.categories] || perk.category}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
