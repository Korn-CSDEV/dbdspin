'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Skull, Heart, Flame, Shield, Sparkles, Tv } from 'lucide-react';

export function Footer() {
  const pathname = usePathname();

  return (
    <footer className="border-t border-[#FF4655]/15 bg-[#0B0C10] text-zinc-400 text-xs py-10 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Col */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Skull className="w-5 h-5 text-[#FF4655]" />
              <span className="font-extrabold text-sm uppercase tracking-wider text-white font-mono">
                Entity&apos;s Codex
              </span>
            </div>
            <p className="text-zinc-400 text-xs leading-relaxed">
              Dark fantasy meta suite for Dead by Daylight Killer mains. Real-time synergy engine, tactical matrix, and challenge tools.
            </p>
          </div>

          {/* Quick Tools */}
          <div>
            <h4 className="font-bold text-zinc-200 uppercase tracking-wider mb-3 text-xs flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-[#FF4655]" /> Killer Tools
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/matrix" className="hover:text-[#FF4655] transition-colors">
                  Killer Tier & Difficulty Matrix
                </Link>
              </li>
              <li>
                <Link href="/builder" className="hover:text-[#FF4655] transition-colors">
                  Build Builder & Synergy Engine
                </Link>
              </li>
              <li>
                <Link href="/roulette" className="hover:text-[#FF4655] transition-colors">
                  Roulette of Chaos
                </Link>
              </li>
            </ul>
          </div>

          {/* Synergy Tags */}
          <div>
            <h4 className="font-bold text-zinc-200 uppercase tracking-wider mb-3 text-xs flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-amber-400" /> Synergy Engine
            </h4>
            <ul className="space-y-1.5 text-zinc-400">
              <li>• Slowdown & Gen Lock Calculations</li>
              <li>• Aura Tracking & Anti-Stealth Scoring</li>
              <li>• Loop Shredder & Vault Mechanics</li>
              <li>• 16:9 High-Res Social Card Export</li>
            </ul>
          </div>

          {/* Disclaimer & Lore */}
          <div>
            <h4 className="font-bold text-zinc-200 uppercase tracking-wider mb-3 text-xs flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" /> The Realm
            </h4>
            <p className="text-[11px] leading-relaxed text-zinc-400">
              Dead by Daylight is a registered trademark of Behaviour Interactive Inc. Entity&apos;s Codex is a fan-created analytical tool and is not affiliated with or endorsed by Behaviour Interactive.
            </p>
          </div>
        </div>

        <div className="border-t border-zinc-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between text-zinc-400 gap-4">
          <p>© {new Date().getFullYear()} Entity&apos;s Codex. Forged in the Dark Mist.</p>
          <div className="flex items-center gap-2">
            <span>Powered by Next.js 15, Tailwind v4 & Framer Motion</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
