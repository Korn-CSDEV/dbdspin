'use client';

import React, { useRef, useState } from 'react';
import { Killer, Perk, Addon, SynergyReport } from '@/types/dbd';
import { toPng } from 'html-to-image';
import { Download, Share2, Sparkles, Skull, Check, Shield, Eye, Flame, Wrench } from 'lucide-react';
import { DiamondPerkSlot } from '@/components/ui/DiamondPerkSlot';
import { AddonSlot } from '@/components/ui/AddonSlot';
import { getTierColor, getCategoryBadge } from '@/lib/utils';

interface SocialCardExportProps {
  killer: Killer | null;
  perks: (Perk | null)[];
  addons: (Addon | null)[];
  synergyReport: SynergyReport;
  buildTitle: string;
}

export function SocialCardExport({
  killer,
  perks,
  addons,
  synergyReport,
  buildTitle,
}: SocialCardExportProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleExportPng = async () => {
    if (!cardRef.current) return;
    setIsExporting(true);

    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2, // 2x high resolution
      });

      const link = document.createElement('a');
      link.download = `entitys-codex-${killer?.slug || 'build'}-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();

      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to generate build image:', err);
    } finally {
      setIsExporting(false);
    }
  };

  const tierInfo = killer ? getTierColor(killer.tier) : null;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-extrabold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
          <Share2 className="w-4 h-4 text-[#FF4655]" /> 16:9 Social Card Graphic
        </h4>

        <button
          type="button"
          onClick={handleExportPng}
          disabled={isExporting || !killer}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FF4655] hover:bg-[#ff2d3f] disabled:opacity-50 text-white text-xs font-bold uppercase tracking-wider shadow-[0_0_15px_rgba(255,70,85,0.4)] transition-all cursor-pointer"
        >
          {downloadSuccess ? (
            <>
              <Check className="w-4 h-4 text-white" /> Downloaded!
            </>
          ) : (
            <>
              <Download className="w-4 h-4" /> {isExporting ? 'Generating...' : 'Export 16:9 Card'}
            </>
          )}
        </button>
      </div>

      {/* Rendered 16:9 Graphic Container */}
      <div className="overflow-x-auto pb-2">
        <div
          ref={cardRef}
          className="w-[840px] h-[472.5px] rounded-2xl bg-[#0B0C10] border-2 border-[#FF4655]/40 p-6 flex flex-col justify-between relative overflow-hidden shadow-2xl text-white select-none shrink-0"
          style={{
            backgroundImage:
              'radial-gradient(ellipse at 80% 20%, rgba(138, 43, 226, 0.15), transparent 50%), radial-gradient(ellipse at 20% 80%, rgba(255, 70, 85, 0.15), transparent 50%)',
          }}
        >
          {/* Header watermark */}
          <div className="flex items-center justify-between z-10">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#FF4655] flex items-center justify-center shadow-[0_0_10px_rgba(255,70,85,0.8)]">
                <Skull className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-extrabold text-sm tracking-wider uppercase font-mono">
                  Entity&apos;s <span className="text-[#FF4655]">Codex</span>
                </span>
                <span className="text-[9px] text-zinc-400 block -mt-1 tracking-widest uppercase">
                  Dead by Daylight Meta Suite
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="px-3 py-1 rounded-full bg-zinc-900/90 border border-zinc-800 text-[11px] text-zinc-300 font-mono">
                Synergy Score: <span className="font-bold text-emerald-400">{synergyReport.overallScore}/100</span>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="grid grid-cols-12 gap-6 items-center z-10 my-auto">
            {/* Killer Profile Col */}
            <div className="col-span-4 flex flex-col items-center text-center">
              <div className="relative w-28 h-28 rounded-2xl overflow-hidden border-2 border-[#FF4655] shadow-[0_0_20px_rgba(255,70,85,0.4)] mb-2 bg-zinc-900">
                {killer ? (
                  <img src={killer.portraitUrl} alt={killer.alias} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-zinc-600">No Killer</div>
                )}
                {killer && (
                  <span className="absolute top-1 left-1 px-2 py-0.5 rounded bg-red-600 font-black text-[10px] text-white">
                    Tier {killer.tier}
                  </span>
                )}
              </div>
              <h3 className="font-extrabold text-base text-white">{killer?.alias || 'Select Killer'}</h3>
              <p className="text-[11px] text-zinc-400">{killer?.name}</p>
            </div>

            {/* Loadout Perks & Addons Col */}
            <div className="col-span-8 flex flex-col gap-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#FF4655] block mb-1">
                  Equipped Perks
                </span>
                <div className="flex items-center justify-start gap-4">
                  {perks.map((p, idx) => (
                    <div key={idx} className="scale-90 origin-left">
                      <DiamondPerkSlot perk={p} slotIndex={idx} size="sm" showCategoryBadge={false} disabled />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 block mb-1">
                  Add-ons
                </span>
                <div className="flex items-center gap-4">
                  {addons.map((a, idx) => (
                    <div key={idx} className="scale-90 origin-left">
                      <AddonSlot addon={a} slotIndex={idx} disabled />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Footer Bar of Graphic */}
          <div className="flex items-center justify-between border-t border-zinc-800/80 pt-3 z-10 text-[11px] text-zinc-400">
            <span className="font-bold text-zinc-200">{buildTitle || 'Custom Entity Build'}</span>
            <span className="font-mono text-zinc-500">entitys-codex.app/builder</span>
          </div>

          {/* Background Ambient Mist FX */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF4655]/10 rounded-full blur-[100px] pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
