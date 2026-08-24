'use client';

import React, { useState, useEffect } from 'react';
import { useRouletteStore } from '@/stores/useRouletteStore';
import { RouletteMode } from '@/types/dbd';
import { THEMED_PRESETS } from '@/data/challenges';
import { DiamondPerkSlot } from '@/components/ui/DiamondPerkSlot';
import { AddonSlot } from '@/components/ui/AddonSlot';
import { ChallengeCard } from './ChallengeCard';
import { SeedControl } from './SeedControl';
import { getTierColor, getDifficultyColor, cn } from '@/lib/utils';
import confetti from 'canvas-confetti';
import {
  Dices,
  Flame,
  AlertTriangle,
  Sparkles,
  Lock,
  RotateCw,
  Zap,
  Activity,
  Shield,
  Layers,
} from 'lucide-react';

export function WheelSpinner() {
  const {
    mode,
    setMode,
    currentSeed,
    currentRoll,
    isSpinning,
    selectedPresetId,
    setSelectedPresetId,
    lockedSlots,
    toggleLockKiller,
    toggleLockPerk,
    toggleLockAddon,
    spin,
  } = useRouletteStore();

  const [animating, setAnimating] = useState(false);

  // Initialize first spin if no current roll
  useEffect(() => {
    if (!currentRoll) {
      spin(currentSeed);
    }
  }, [currentRoll, currentSeed, spin]);

  const handleTriggerSpin = () => {
    setAnimating(true);

    // Audio cue (Web Audio API synthetic chime)
    try {
      if (typeof window !== 'undefined' && window.AudioContext) {
        const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(140, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(540, ctx.currentTime + 0.4);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.5);
      }
    } catch {
      // Audio context might be restricted before user gesture
    }

    setTimeout(() => {
      spin();
      setAnimating(false);

      // Trigger Entity blood confetti
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#FF4655', '#8A2BE2', '#F59E0B', '#14161D'],
      });
    }, 450);
  };

  const killer = currentRoll?.killer;
  const perks = currentRoll?.perks || [null, null, null, null];
  const addons = currentRoll?.addons || [null, null];
  const tierInfo = killer ? getTierColor(killer.tier) : null;
  const diffClass = killer ? getDifficultyColor(killer.difficulty) : '';

  return (
    <div className="space-y-6">
      {/* Mode Selector Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setMode('total-chaos')}
          className={cn(
            'flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer',
            mode === 'total-chaos'
              ? 'bg-[#FF4655] text-white shadow-[0_0_20px_rgba(255,70,85,0.5)] scale-105'
              : 'bg-[#14161D] text-zinc-400 hover:text-white border border-zinc-800'
          )}
        >
          <Dices className="w-4 h-4" /> 100% Total Chaos
        </button>

        <button
          type="button"
          onClick={() => setMode('themed-nightmare')}
          className={cn(
            'flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer',
            mode === 'themed-nightmare'
              ? 'bg-[#8A2BE2] text-white shadow-[0_0_20px_rgba(138,43,226,0.5)] scale-105'
              : 'bg-[#14161D] text-zinc-400 hover:text-white border border-zinc-800'
          )}
        >
          <Sparkles className="w-4 h-4" /> Themed Nightmare
        </button>

        <button
          type="button"
          onClick={() => setMode('streamer-handicap')}
          className={cn(
            'flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer',
            mode === 'streamer-handicap'
              ? 'bg-amber-600 text-white shadow-[0_0_20px_rgba(245,158,11,0.5)] scale-105'
              : 'bg-[#14161D] text-zinc-400 hover:text-white border border-zinc-800'
          )}
        >
          <AlertTriangle className="w-4 h-4" /> Streamer Handicap
        </button>
      </div>

      {/* Preset Selector if in Themed Nightmare Mode */}
      {mode === 'themed-nightmare' && (
        <div className="p-4 rounded-2xl bg-[#14161D] border border-purple-500/30">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-400 flex items-center gap-1.5">
              <Layers className="w-4 h-4" /> Select Nightmare Theme Preset
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {THEMED_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => setSelectedPresetId(preset.id)}
                className={cn(
                  'p-3 rounded-xl border text-left transition-all cursor-pointer',
                  selectedPresetId === preset.id
                    ? 'bg-purple-950/40 border-purple-500 shadow-[0_0_15px_rgba(138,43,226,0.3)]'
                    : 'bg-zinc-900/60 border-zinc-800 hover:border-purple-500/40'
                )}
              >
                <h4 className="text-xs font-extrabold text-white mb-1">{preset.title}</h4>
                <p className="text-[11px] text-zinc-400 line-clamp-2 leading-relaxed">{preset.description}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Roulette Display Stage */}
      <div
        className={cn(
          'rounded-3xl bg-[#14161D] border-2 border-[#FF4655]/30 p-6 sm:p-8 shadow-[0_0_60px_rgba(0,0,0,0.8)] relative transition-all duration-300',
          animating && 'scale-[0.99] border-[#FF4655]'
        )}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Rolled Killer Showcase */}
          <div className="lg:col-span-5 flex flex-col items-center text-center">
            <div className="relative group">
              <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-3xl overflow-hidden border-2 border-[#FF4655] shadow-[0_0_30px_rgba(255,70,85,0.4)] bg-zinc-950 relative">
                {killer ? (
                  <img
                    src={killer.portraitUrl}
                    alt={killer.alias}
                    className={cn(
                      'w-full h-full object-cover transition-transform duration-500',
                      animating ? 'scale-110 blur-sm' : 'scale-100'
                    )}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-zinc-600">Spin to summon</div>
                )}

                {/* Tier Badge */}
                {killer && (
                  <span
                    className={cn(
                      'absolute top-3 left-3 px-2.5 py-1 rounded-md text-xs font-black uppercase tracking-wider border shadow-md',
                      tierInfo?.badge,
                      tierInfo?.glow
                    )}
                  >
                    Tier {killer.tier}
                  </span>
                )}

                {/* Difficulty */}
                {killer && (
                  <span
                    className={cn(
                      'absolute top-3 right-3 px-2 py-0.5 rounded-md text-[10px] font-bold border',
                      diffClass
                    )}
                  >
                    {killer.difficulty}
                  </span>
                )}
              </div>

              {/* Killer Lock Toggle */}
              <button
                type="button"
                onClick={toggleLockKiller}
                className={cn(
                  'absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full border text-xs font-bold flex items-center gap-1.5 shadow-lg transition-all cursor-pointer z-10',
                  lockedSlots.killer
                    ? 'bg-amber-500/20 text-amber-400 border-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]'
                    : 'bg-zinc-900 text-zinc-400 border-zinc-700 hover:text-white'
                )}
              >
                <Lock className="w-3 h-3" />
                <span>{lockedSlots.killer ? 'Killer Locked' : 'Lock Killer'}</span>
              </button>
            </div>

            <div className="mt-6">
              <h3 className="text-2xl font-black text-white tracking-wide">{killer?.alias || 'The Unknown'}</h3>
              <p className="text-xs text-zinc-400 mb-2">{killer?.name}</p>

              {killer && (
                <div className="flex items-center justify-center gap-3 text-xs font-mono text-zinc-300">
                  <span className="flex items-center gap-1 text-amber-400">
                    <Zap className="w-3.5 h-3.5" /> {killer.movementSpeed} m/s
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-rose-400">
                    <Activity className="w-3.5 h-3.5" /> {killer.terrorRadius}m TR
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Loadout Perks & Addons Showcase */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            {/* 4 Diamond Perks */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase tracking-widest text-[#FF4655] font-bold">
                  Rolled Perk Loadout
                </span>
                <span className="text-[11px] text-zinc-400">Click lock icon to hold perk</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 justify-items-center bg-zinc-950/60 p-4 rounded-2xl border border-zinc-800">
                {perks.map((p, idx) => (
                  <DiamondPerkSlot
                    key={idx}
                    perk={p}
                    slotIndex={idx}
                    isLocked={lockedSlots.perks[idx]}
                    onToggleLock={() => toggleLockPerk(idx)}
                    size="md"
                  />
                ))}
              </div>
            </div>

            {/* 2 Add-ons */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold">
                  Rolled Add-ons
                </span>
                <span className="text-[11px] text-zinc-400">Add-ons match active killer</span>
              </div>

              <div className="flex items-center justify-center gap-8 bg-zinc-950/60 p-4 rounded-2xl border border-zinc-800">
                {addons.map((a, idx) => (
                  <AddonSlot
                    key={idx}
                    addon={a}
                    slotIndex={idx}
                    isLocked={lockedSlots.addons[idx]}
                    onToggleLock={() => toggleLockAddon(idx)}
                  />
                ))}
              </div>
            </div>

            {/* Spin CTA Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleTriggerSpin}
                disabled={animating}
                className={cn(
                  'w-full py-4 rounded-2xl bg-gradient-to-r from-[#FF4655] via-red-600 to-[#8A2BE2] text-white font-black text-sm uppercase tracking-widest shadow-[0_0_30px_rgba(255,70,85,0.6)] hover:shadow-[0_0_50px_rgba(255,70,85,0.9)] transition-all cursor-pointer flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98]',
                  animating && 'opacity-70 animate-pulse'
                )}
              >
                <RotateCw className={cn('w-5 h-5', animating && 'animate-spin')} />
                <span>{animating ? 'Summoning from the Fog...' : 'Summon Entity (Spin Roulette)'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Streamer Challenge Card if active */}
      {currentRoll?.challenge && mode === 'streamer-handicap' && (
        <ChallengeCard challenge={currentRoll.challenge} />
      )}

      {/* Seed Controls */}
      <SeedControl />
    </div>
  );
}
