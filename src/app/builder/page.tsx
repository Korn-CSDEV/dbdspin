'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Killer, Perk, Addon, BuildLoadout } from '@/types/dbd';
import { KILLERS } from '@/data/killers';
import { PERKS } from '@/data/perks';
import { ADDONS } from '@/data/addons';
import { calculateSynergy } from '@/lib/synergyEngine';
import { encodeBuildToQuery, decodeBuildFromQuery } from '@/lib/urlEncoding';
import { useBuildStore } from '@/stores/useBuildStore';
import { DiamondPerkSlot } from '@/components/ui/DiamondPerkSlot';
import { AddonSlot } from '@/components/ui/AddonSlot';
import { SynergyMeter } from '@/components/builder/SynergyMeter';
import { TacticalAdvisor } from '@/components/builder/TacticalAdvisor';
import { PerkSelectorModal } from '@/components/builder/PerkSelectorModal';
import { AddonSelectorModal } from '@/components/builder/AddonSelectorModal';
import { SocialCardExport } from '@/components/builder/SocialCardExport';
import { CommunityBuilds } from '@/components/builder/CommunityBuilds';
import { getTierColor, cn } from '@/lib/utils';
import { useLanguageStore } from '@/stores/useLanguageStore';
import { TRANSLATIONS } from '@/data/translations';
import {
  Hammer,
  Share2,
  Copy,
  Check,
  RotateCcw,
  Sparkles,
  Save,
  ChevronDown,
  Layers,
  Zap,
  Activity,
  Plus,
} from 'lucide-react';

function BuilderContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { lang } = useLanguageStore();
  const t = TRANSLATIONS[lang];

  const {
    loadout,
    setKiller,
    setPerk,
    removePerk,
    setAddon,
    removeAddon,
    resetBuild,
    loadBuild,
    saveCurrentBuild,
  } = useBuildStore();

  const [activePerkSlot, setActivePerkSlot] = useState<number | null>(null);
  const [activeAddonSlot, setActiveAddonSlot] = useState<number | null>(null);
  const [killerSelectorOpen, setKillerSelectorOpen] = useState(false);
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [buildTitleInput, setBuildTitleInput] = useState('');
  const [buildDescInput, setBuildDescInput] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);

  // Check URL query parameters for shared builds on mount
  useEffect(() => {
    const encoded = searchParams.get('loadout');
    if (encoded) {
      const decoded = decodeBuildFromQuery(encoded);
      if (decoded) {
        loadBuild(decoded);
      }
    }
  }, [searchParams, loadBuild]);

  const activeKiller = useMemo(() => {
    return KILLERS.find((k) => k.id === loadout.killerId) || null;
  }, [loadout.killerId]);

  const activePerks = useMemo(() => {
    return loadout.perkIds.map((id) => PERKS.find((p) => p.id === id) || null);
  }, [loadout.perkIds]);

  const activeAddons = useMemo(() => {
    return loadout.addonIds.map((id) => ADDONS.find((a) => a.id === id) || null);
  }, [loadout.addonIds]);

  // Real-time synergy computation
  const synergyReport = useMemo(() => {
    return calculateSynergy(loadout.killerId, loadout.perkIds, loadout.addonIds);
  }, [loadout.killerId, loadout.perkIds, loadout.addonIds]);

  const handleShareLink = () => {
    const encoded = encodeBuildToQuery(loadout);
    const url = `${window.location.origin}/builder?loadout=${encoded}`;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleSaveBuild = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buildTitleInput.trim()) return;
    saveCurrentBuild(buildTitleInput.trim(), buildDescInput.trim());
    setSaveModalOpen(false);
    setBuildTitleInput('');
    setBuildDescInput('');
  };

  const tierInfo = activeKiller ? getTierColor(activeKiller.tier) : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-zinc-800/80 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF4655]/10 border border-[#FF4655]/30 text-[#FF4655] text-xs font-mono font-bold tracking-widest uppercase mb-2">
            <Sparkles className="w-3.5 h-3.5" /> {t.builder.synergyTitle}
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white uppercase font-mono tracking-tight">
            {t.builder.title}
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl mt-1">
            {t.builder.subtitle}
          </p>
        </div>

        {/* Global Action Toolbar */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShareLink}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-bold text-zinc-200 transition-all cursor-pointer shadow-md"
          >
            {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4 text-[#FF4655]" />}
            <span>{copiedLink ? (lang === 'th' ? 'คัดลอกลิงก์แล้ว!' : 'Share Link Copied!') : (lang === 'th' ? 'แชร์บิลด์' : 'Share Loadout')}</span>
          </button>

          <button
            type="button"
            onClick={() => setSaveModalOpen(true)}
            disabled={!loadout.killerId}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FF4655] hover:bg-[#ff2d3f] disabled:opacity-50 text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-[0_0_15px_rgba(255,70,85,0.4)]"
          >
            <Save className="w-4 h-4" /> {lang === 'th' ? 'บันทึกบิลด์' : 'Save Build'}
          </button>

          <button
            type="button"
            onClick={resetBuild}
            className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
            title="Reset Loadout"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Builder Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Interactive Loadout Planner (Killer + 4 Diamond Perks + 2 Add-ons) */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Killer Selection Card */}
          <div className="rounded-3xl bg-[#14161D] border-2 border-[#FF4655]/30 p-6 shadow-xl relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#FF4655] font-bold">
                1. Select Killer
              </span>
              <button
                type="button"
                onClick={() => setKillerSelectorOpen(!killerSelectorOpen)}
                className="flex items-center gap-1.5 text-xs font-bold text-zinc-300 hover:text-[#FF4655] transition-colors cursor-pointer"
              >
                Change Killer <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {activeKiller ? (
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-[#FF4655] shadow-[0_0_20px_rgba(255,70,85,0.3)] bg-zinc-950 shrink-0">
                  <img
                    src={activeKiller.portraitUrl}
                    alt={activeKiller.alias}
                    className="w-full h-full object-cover"
                  />
                  <span
                    className={cn(
                      'absolute top-1.5 left-1.5 px-2 py-0.5 rounded text-[10px] font-black uppercase border',
                      tierInfo?.badge
                    )}
                  >
                    Tier {activeKiller.tier}
                  </span>
                </div>

                <div className="flex-1 text-center sm:text-left space-y-2">
                  <div>
                    <h3 className="text-xl font-black text-white">{activeKiller.alias}</h3>
                    <p className="text-xs text-zinc-400">{activeKiller.name}</p>
                  </div>

                  <p className="text-xs text-zinc-300 line-clamp-2">
                    <strong className="text-white">{activeKiller.powerName}:</strong> {activeKiller.powerDescription}
                  </p>

                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs font-mono text-zinc-400">
                    <span className="flex items-center gap-1 text-amber-400 font-semibold">
                      <Zap className="w-3.5 h-3.5" /> {activeKiller.movementSpeed} m/s
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-rose-400 font-semibold">
                      <Activity className="w-3.5 h-3.5" /> {activeKiller.terrorRadius}m TR
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setKillerSelectorOpen(true)}
                className="w-full py-8 border-2 border-dashed border-zinc-700/80 hover:border-[#FF4655] rounded-2xl bg-zinc-900/50 hover:bg-zinc-900 flex flex-col items-center justify-center text-zinc-400 hover:text-white transition-all cursor-pointer"
              >
                <Plus className="w-8 h-8 text-[#FF4655] mb-2" />
                <span className="text-sm font-bold uppercase tracking-wider">Click to Choose Killer</span>
              </button>
            )}

            {/* Killer Selection Dropdown Grid */}
            {killerSelectorOpen && (
              <div className="mt-5 pt-5 border-t border-zinc-800 grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-h-60 overflow-y-auto pr-1">
                {KILLERS.map((k) => (
                  <button
                    key={k.id}
                    type="button"
                    onClick={() => {
                      setKiller(k.id);
                      setKillerSelectorOpen(false);
                    }}
                    className={cn(
                      'p-2.5 rounded-xl border text-left flex items-center gap-2.5 transition-all cursor-pointer',
                      loadout.killerId === k.id
                        ? 'bg-[#FF4655]/20 border-[#FF4655] text-white shadow-md'
                        : 'bg-zinc-900/70 border-zinc-800 text-zinc-300 hover:bg-zinc-800'
                    )}
                  >
                    <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0 border border-zinc-700 bg-zinc-950">
                      <img src={k.portraitUrl} alt={k.alias} className="w-full h-full object-cover" />
                    </div>
                    <div className="truncate">
                      <p className="text-xs font-bold truncate leading-tight">{k.alias}</p>
                      <span className="text-[10px] text-zinc-400 font-mono">Tier {k.tier}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 2. 4 Diamond Perk Slots */}
          <div className="rounded-3xl bg-[#14161D] border border-zinc-800 p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-widest text-purple-400 font-bold">
                2. Equip 4 Perks (Diamond Slots)
              </span>
              <span className="text-[11px] text-zinc-400">Click slot to change perk</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 justify-items-center bg-zinc-950/60 p-5 rounded-2xl border border-zinc-800/80">
              {activePerks.map((p, idx) => (
                <DiamondPerkSlot
                  key={idx}
                  perk={p}
                  slotIndex={idx}
                  onClick={() => setActivePerkSlot(idx)}
                  onRemove={() => removePerk(idx)}
                  size="lg"
                />
              ))}
            </div>
          </div>

          {/* 3. 2 Add-on Slots */}
          <div className="rounded-3xl bg-[#14161D] border border-zinc-800 p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold">
                3. Equip 2 Add-ons
              </span>
              <span className="text-[11px] text-zinc-400">
                {activeKiller ? `Add-ons for ${activeKiller.alias}` : 'Select a killer first'}
              </span>
            </div>

            <div className="flex items-center justify-center gap-10 bg-zinc-950/60 p-5 rounded-2xl border border-zinc-800/80">
              {activeAddons.map((a, idx) => (
                <AddonSlot
                  key={idx}
                  addon={a}
                  slotIndex={idx}
                  onClick={() => activeKiller && setActiveAddonSlot(idx)}
                  onRemove={() => removeAddon(idx)}
                  disabled={!activeKiller}
                />
              ))}
            </div>
          </div>

          {/* 4. 16:9 Social Card Exporter */}
          <div className="rounded-3xl bg-[#14161D] border border-zinc-800 p-6 shadow-xl">
            <SocialCardExport
              killer={activeKiller}
              perks={activePerks}
              addons={activeAddons}
              synergyReport={synergyReport}
              buildTitle={buildTitleInput || `${activeKiller?.alias || 'Entity'} Meta Loadout`}
            />
          </div>
        </div>

        {/* Right Column: Real-Time Synergy Engine & Tactical AI Advisor */}
        <div className="lg:col-span-5 space-y-6">
          <SynergyMeter report={synergyReport} />
          <TacticalAdvisor report={synergyReport} />
        </div>
      </div>

      {/* Community & Saved Builds Section */}
      <div className="pt-10 border-t border-zinc-800">
        <CommunityBuilds />
      </div>

      {/* Perk Selector Modal */}
      <PerkSelectorModal
        isOpen={activePerkSlot !== null}
        onClose={() => setActivePerkSlot(null)}
        currentSlotIndex={activePerkSlot ?? 0}
        selectedPerkIds={loadout.perkIds}
        onSelectPerk={(perk) => {
          if (activePerkSlot !== null) {
            setPerk(activePerkSlot, perk.id);
          }
        }}
      />

      {/* Addon Selector Modal */}
      <AddonSelectorModal
        isOpen={activeAddonSlot !== null}
        onClose={() => setActiveAddonSlot(null)}
        killerId={loadout.killerId}
        currentSlotIndex={activeAddonSlot ?? 0}
        selectedAddonIds={loadout.addonIds}
        onSelectAddon={(addon) => {
          if (activeAddonSlot !== null) {
            setAddon(activeAddonSlot, addon.id);
          }
        }}
      />

      {/* Save Build Modal */}
      {saveModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className="w-full max-w-md rounded-2xl bg-[#14161D] border border-[#FF4655]/40 p-6 shadow-2xl space-y-4 text-white">
            <h3 className="text-lg font-black uppercase tracking-wide flex items-center gap-2">
              <Save className="w-5 h-5 text-[#FF4655]" /> Save Custom Build
            </h3>
            <form onSubmit={handleSaveBuild} className="space-y-3">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 block mb-1">
                  Build Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Blight: 90-Degree Flick Demon"
                  value={buildTitleInput}
                  onChange={(e) => setBuildTitleInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-sm text-white focus:outline-none focus:border-[#FF4655]"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 block mb-1">
                  Tactical Notes / Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Describe the playstyle and combo strategy..."
                  value={buildDescInput}
                  onChange={(e) => setBuildDescInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-sm text-white focus:outline-none focus:border-[#FF4655]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setSaveModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-zinc-800 text-xs font-bold text-zinc-300 hover:bg-zinc-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#FF4655] hover:bg-[#ff2d3f] text-xs font-bold uppercase tracking-wider text-white shadow-md cursor-pointer"
                >
                  Save to Codex
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function BuilderPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-zinc-400 font-mono">Loading Entity&apos;s Build Engine...</div>}>
      <BuilderContent />
    </Suspense>
  );
}
