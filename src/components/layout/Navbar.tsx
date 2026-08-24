'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Skull, Grid, Hammer, Dices, Sparkles, Menu, X, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguageStore } from '@/stores/useLanguageStore';
import { TRANSLATIONS } from '@/data/translations';

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, toggleLang } = useLanguageStore();
  const t = TRANSLATIONS[lang];

  const navItems = [
    { href: '/', label: t.nav.fog, icon: Skull },
    { href: '/matrix', label: t.nav.matrix, icon: Grid },
    { href: '/builder', label: t.nav.builder, icon: Hammer },
    { href: '/roulette', label: t.nav.roulette, icon: Dices },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[#FF4655]/20 bg-[#0B0C10]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-[#FF4655] to-[#8A2BE2] p-0.5 shadow-[0_0_15px_rgba(255,70,85,0.4)] group-hover:shadow-[0_0_25px_rgba(255,70,85,0.7)] transition-all">
              <div className="w-full h-full bg-[#0B0C10] rounded-[7px] flex items-center justify-center">
                <Skull className="w-5 h-5 text-[#FF4655] group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-wider text-white uppercase flex items-center gap-1.5 font-mono">
                Entity&apos;s <span className="text-[#FF4655] drop-shadow-[0_0_8px_rgba(255,70,85,0.8)]">Codex</span>
              </span>
              <span className="text-[10px] text-zinc-400 tracking-widest uppercase block -mt-1 font-semibold">
                DBD Killer Suite
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold uppercase tracking-wider transition-all duration-200',
                    isActive
                      ? 'bg-[#FF4655]/15 text-[#FF4655] border border-[#FF4655]/40 shadow-[0_0_12px_rgba(255,70,85,0.25)]'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Right Action: Language Switcher & Meta Patch Indicator */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Language Toggle Button */}
            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-700 hover:border-[#FF4655]/60 text-xs font-bold text-zinc-200 hover:text-white transition-all shadow-md cursor-pointer hover:scale-105 active:scale-95"
              title={lang === 'th' ? 'Switch to English' : 'เปลี่ยนเป็นภาษาไทย'}
            >
              <Globe className="w-3.5 h-3.5 text-[#FF4655]" />
              <span className="font-mono text-[11px] uppercase tracking-wider">
                {lang === 'th' ? '🇹🇭 ภาษาไทย' : '🇺🇸 English'}
              </span>
            </button>

            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900/80 border border-zinc-800 text-[11px] text-zinc-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="font-mono text-zinc-300">{t.nav.patch}</span>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-zinc-800 bg-[#0B0C10] px-4 pt-2 pb-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-semibold uppercase tracking-wider',
                  isActive
                    ? 'bg-[#FF4655]/20 text-[#FF4655] border border-[#FF4655]/30'
                    : 'text-zinc-300 hover:bg-zinc-800'
                )}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}

          {/* Mobile Language Switcher */}
          <div className="pt-2 mt-2 border-t border-zinc-800">
            <button
              onClick={() => {
                toggleLang();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700 text-xs font-bold text-zinc-200"
            >
              <span className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#FF4655]" />
                <span>Language / ภาษา</span>
              </span>
              <span className="font-mono text-[#FF4655]">
                {lang === 'th' ? '🇹🇭 ภาษาไทย' : '🇺🇸 English'}
              </span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
