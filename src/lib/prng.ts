import { Killer, Perk, Addon, StreamerChallenge, ThemedPreset, RouletteMode, RouletteResult } from '@/types/dbd';
import { KILLERS } from '@/data/killers';
import { PERKS } from '@/data/perks';
import { ADDONS } from '@/data/addons';
import { STREAMER_CHALLENGES, THEMED_PRESETS } from '@/data/challenges';

// Mulberry32 32-bit PRNG generator
export function createPRNG(seedStr: string) {
  let h = 1779033703 ^ seedStr.length;
  for (let i = 0; i < seedStr.length; i++) {
    h = Math.imul(h ^ seedStr.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }

  let s = h >>> 0;

  return function nextFloat(): number {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateRandomSeed(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let result = 'SEED-';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export interface LockedRouletteSlots {
  killer?: Killer | null;
  perks: (Perk | null)[];
  addons: (Addon | null)[];
}

export function rollRoulette(
  seed: string,
  mode: RouletteMode,
  lockedState?: LockedRouletteSlots,
  selectedPresetId?: string
): RouletteResult {
  const prng = createPRNG(seed);

  // 1. Roll Killer
  let selectedKiller: Killer;
  if (lockedState?.killer) {
    selectedKiller = lockedState.killer;
  } else if (mode === 'themed-nightmare' && selectedPresetId) {
    const preset = THEMED_PRESETS.find((p) => p.id === selectedPresetId);
    if (preset?.killerSlug) {
      selectedKiller = KILLERS.find((k) => k.slug === preset.killerSlug) || KILLERS[Math.floor(prng() * KILLERS.length)];
    } else {
      selectedKiller = KILLERS[Math.floor(prng() * KILLERS.length)];
    }
  } else {
    selectedKiller = KILLERS[Math.floor(prng() * KILLERS.length)];
  }

  // 2. Roll Perks (4 unique perks)
  const rolledPerks: (Perk | null)[] = [null, null, null, null];
  const usedPerkIds = new Set<string>();

  // Check locked perks first
  if (lockedState) {
    lockedState.perks.forEach((p, idx) => {
      if (p) {
        rolledPerks[idx] = p;
        usedPerkIds.add(p.id);
      }
    });
  }

  if (mode === 'themed-nightmare' && selectedPresetId) {
    const preset = THEMED_PRESETS.find((p) => p.id === selectedPresetId);
    if (preset) {
      const presetPerks = preset.recommendedPerks
        .map((id) => PERKS.find((p) => p.id === id))
        .filter((p): p is Perk => Boolean(p));

      for (let i = 0; i < 4; i++) {
        if (!rolledPerks[i] && presetPerks[i] && !usedPerkIds.has(presetPerks[i].id)) {
          rolledPerks[i] = presetPerks[i];
          usedPerkIds.add(presetPerks[i].id);
        }
      }
    }
  }

  // Fill remaining perk slots randomly
  const availablePerks = [...PERKS];
  for (let i = 0; i < 4; i++) {
    if (!rolledPerks[i]) {
      const eligible = availablePerks.filter((p) => !usedPerkIds.has(p.id));
      if (eligible.length > 0) {
        const picked = eligible[Math.floor(prng() * eligible.length)];
        rolledPerks[i] = picked;
        usedPerkIds.add(picked.id);
      }
    }
  }

  // 3. Roll Add-ons (2 unique addons for the chosen killer)
  const rolledAddons: (Addon | null)[] = [null, null, null];
  const killerAddons = ADDONS.filter((a) => a.killerId === selectedKiller.id);
  const usedAddonIds = new Set<string>();

  if (lockedState) {
    lockedState.addons.forEach((a, idx) => {
      if (a && a.killerId === selectedKiller.id) {
        rolledAddons[idx] = a;
        usedAddonIds.add(a.id);
      }
    });
  }

  for (let i = 0; i < 2; i++) {
    if (!rolledAddons[i]) {
      const eligible = killerAddons.filter((a) => !usedAddonIds.has(a.id));
      if (eligible.length > 0) {
        const picked = eligible[Math.floor(prng() * eligible.length)];
        rolledAddons[i] = picked;
        usedAddonIds.add(picked.id);
      }
    }
  }

  // 4. Roll Challenge (if streamer-handicap mode)
  let challenge: StreamerChallenge | undefined;
  if (mode === 'streamer-handicap') {
    challenge = STREAMER_CHALLENGES[Math.floor(prng() * STREAMER_CHALLENGES.length)];
  }

  let preset: ThemedPreset | undefined;
  if (mode === 'themed-nightmare' && selectedPresetId) {
    preset = THEMED_PRESETS.find((p) => p.id === selectedPresetId);
  }

  return {
    seed,
    timestamp: Date.now(),
    killer: selectedKiller,
    perks: rolledPerks,
    addons: rolledAddons.slice(0, 2),
    challenge,
    preset,
    mode,
  };
}
