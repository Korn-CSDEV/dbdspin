'use client';

import React from 'react';
import Link from 'next/link';
import { Skull, Grid, Hammer, Dices, Zap, Shield, Sparkles, ArrowRight, Activity, Flame } from 'lucide-react';
import { KILLERS } from '@/data/killers';
import { PRESET_BUILDS } from '@/data/presetBuilds';
import { KillerCard } from '@/components/matrix/KillerCard';
import { KillerModal } from '@/components/matrix/KillerModal';
import { Killer } from '@/types/dbd';
import { useLanguageStore } from '@/stores/useLanguageStore';
import { TRANSLATIONS } from '@/data/translations';

export default function HomePage() {
  const { lang } = useLanguageStore();
  const t = TRANSLATIONS[lang];

  const [selectedKiller, setSelectedKiller] = React.useState<Killer | null>(null);
  const [modalOpen, setModalOpen] = React.useState(false);

  const handleSelectKiller = (killer: Killer) => {
    setSelectedKiller(killer);
    setModalOpen(true);
  };

  const topKillers = KILLERS.slice(0, 4);

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative pt-16 pb-20 px-4 sm:px-6 lg:px-8 text-center max-w-5xl mx-auto overflow-hidden">
        {/* Glow Accent */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF4655]/10 border border-[#FF4655]/30 text-[#FF4655] text-xs font-mono font-bold tracking-widest uppercase mb-6 shadow-[0_0_20px_rgba(255,70,85,0.2)]">
          <Sparkles className="w-3.5 h-3.5 animate-spin" /> {lang === 'th' ? 'ชุดเครื่องมือวิเคราะห์เมต้าคิลเลอร์ DBD' : 'Dark Fantasy Meta Suite for Killer Mains'}
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white uppercase font-mono leading-none mb-6">
          {t.home.heroTitlePrefix} <span className="text-[#FF4655] drop-shadow-[0_0_25px_rgba(255,70,85,0.8)]">{t.home.heroTitleSuffix}</span>
        </h1>

        <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed mb-10">
          {t.home.heroSubtitle}
        </p>

        {/* Hero Quick Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/builder"
            className="flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#FF4655] hover:bg-[#ff2d3f] text-white font-extrabold text-xs uppercase tracking-wider shadow-[0_0_25px_rgba(255,70,85,0.5)] hover:shadow-[0_0_40px_rgba(255,70,85,0.8)] hover:scale-105 transition-all"
          >
            <Hammer className="w-4 h-4" /> {t.home.openBuilder}
          </Link>

          <Link
            href="/matrix"
            className="flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#14161D] hover:bg-zinc-900 border border-zinc-700 hover:border-[#FF4655]/50 text-white font-bold text-xs uppercase tracking-wider transition-all"
          >
            <Grid className="w-4 h-4 text-[#FF4655]" /> {t.home.killerMatrix}
          </Link>

          <Link
            href="/roulette"
            className="flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#8A2BE2]/20 hover:bg-[#8A2BE2]/30 border border-[#8A2BE2]/50 text-purple-300 font-bold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(138,43,226,0.3)] transition-all"
          >
            <Dices className="w-4 h-4 text-purple-400" /> {t.home.roulette}
          </Link>
        </div>
      </section>

      {/* Feature Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Pillar 1: Killer Matrix */}
          <Link
            href="/matrix"
            className="p-6 rounded-2xl bg-[#14161D] border border-zinc-800 hover:border-[#FF4655]/50 hover:shadow-[0_0_30px_rgba(255,70,85,0.2)] transition-all group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#FF4655]/10 border border-[#FF4655]/30 flex items-center justify-center text-[#FF4655] mb-4 group-hover:scale-110 transition-transform">
                <Grid className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-white mb-2 uppercase tracking-wide group-hover:text-[#FF4655] transition-colors">
                Killer Tier & Difficulty Matrix
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                Multi-dimensional filtering across S-D tiers, 4 difficulty levels, and playstyles. Detailed tactical breakdowns, 3 teachable ratings, strengths, and counter-tips.
              </p>
            </div>
            <span className="text-xs font-bold text-[#FF4655] flex items-center gap-1">
              Explore Killer Matrix <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>

          {/* Pillar 2: Real-time Synergy Engine */}
          <Link
            href="/builder"
            className="p-6 rounded-2xl bg-[#14161D] border border-zinc-800 hover:border-[#FF4655]/50 hover:shadow-[0_0_30px_rgba(255,70,85,0.2)] transition-all group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-4 group-hover:scale-110 transition-transform">
                <Hammer className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-white mb-2 uppercase tracking-wide group-hover:text-amber-400 transition-colors">
                Build Builder & Synergy Engine
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                Real-time category balance (% Slowdown, Info, Chase, Utility, Endgame), automated AI warnings, active combo detection, and 16:9 social card graphic export.
              </p>
            </div>
            <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
              Launch Build Builder <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>

          {/* Pillar 3: Roulette of Chaos */}
          <Link
            href="/roulette"
            className="p-6 rounded-2xl bg-[#14161D] border border-zinc-800 hover:border-[#8A2BE2]/50 hover:shadow-[0_0_30px_rgba(138,43,226,0.2)] transition-all group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-4 group-hover:scale-110 transition-transform">
                <Dices className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-white mb-2 uppercase tracking-wide group-hover:text-purple-400 transition-colors">
                Roulette of Chaos
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                Total Chaos spins, Themed Nightmares, and Handicap challenge rules. Shareable deterministic seeds with custom loadout generators.
              </p>
            </div>
            <span className="text-xs font-bold text-purple-400 flex items-center gap-1">
              Spin Roulette of Chaos <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </div>
      </section>

      {/* Featured Apex Killers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-[#FF4655] uppercase font-bold">
              Current Meta Snapshot
            </span>
            <h2 className="text-2xl font-black text-white uppercase tracking-wide">Featured S & A-Tier Killers</h2>
          </div>
          <Link
            href="/matrix"
            className="text-xs font-bold text-[#FF4655] hover:underline flex items-center gap-1"
          >
            View Full 16+ Killer Matrix <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {topKillers.map((killer) => (
            <KillerCard key={killer.id} killer={killer} onSelect={handleSelectKiller} />
          ))}
        </div>
      </section>

      {/* Killer Tactical Modal */}
      <KillerModal
        killer={selectedKiller}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
