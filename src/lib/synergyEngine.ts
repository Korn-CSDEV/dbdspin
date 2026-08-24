import { Killer, Perk, Addon, SynergyReport, PerkCategory } from '@/types/dbd';
import { KILLERS } from '@/data/killers';
import { PERKS } from '@/data/perks';

export function calculateSynergy(
  killerId: string | null,
  perkIds: (string | null)[],
  addonIds: (string | null)[]
): SynergyReport {
  const activePerks = perkIds
    .filter((id): id is string => Boolean(id))
    .map((id) => PERKS.find((p) => p.id === id))
    .filter((p): p is Perk => Boolean(p));

  const killer = killerId ? KILLERS.find((k) => k.id === killerId) : null;

  const totalCount = activePerks.length;
  const counts: Record<PerkCategory, number> = {
    Slowdown: 0,
    Info: 0,
    Chase: 0,
    Utility: 0,
    Endgame: 0,
    Stealth: 0,
  };

  activePerks.forEach((perk) => {
    if (counts[perk.category] !== undefined) {
      counts[perk.category]++;
    }
  });

  const percentages = {
    Slowdown: totalCount > 0 ? Math.round((counts.Slowdown / totalCount) * 100) : 0,
    Info: totalCount > 0 ? Math.round((counts.Info / totalCount) * 100) : 0,
    Chase: totalCount > 0 ? Math.round((counts.Chase / totalCount) * 100) : 0,
    Utility: totalCount > 0 ? Math.round((counts.Utility / totalCount) * 100) : 0,
    Endgame: totalCount > 0 ? Math.round((counts.Endgame / totalCount) * 100) : 0,
    Stealth: totalCount > 0 ? Math.round((counts.Stealth / totalCount) * 100) : 0,
  };

  const warnings: string[] = [];
  const recommendations: string[] = [];
  const activeSynergies: string[] = [];

  const perkSlugs = new Set(activePerks.map((p) => p.slug));

  // --- COMBO DETECTIONS ---
  if (perkSlugs.has('spirit-fury') && perkSlugs.has('enduring')) {
    activeSynergies.push('“Pallet Shredder” Combo: Spirit Fury + Enduring ensures you walk directly through pallets and hit survivors instantly.');
  }

  if (perkSlugs.has('weave-attunement') && perkSlugs.has('franklins-demise')) {
    activeSynergies.push('“Omniscient Wallhack” Combo: Franklin’s Demise knocks items to the floor, triggering Weave Attunement’s permanent aura reveal.');
  }

  if (perkSlugs.has('hex-undying') && (perkSlugs.has('hex-devour-hope') || perkSlugs.has('hex-blood-favour') || perkSlugs.has('hex-no-one-escapes-death'))) {
    activeSynergies.push('“Hex Insurance” Synergy: Hex: Undying shields your primary Hex totem from early survivor cleanses.');
  }

  if (perkSlugs.has('hex-pentimento') && (perkSlugs.has('hex-haunted-ground') || perkSlugs.has('hex-devour-hope') || perkSlugs.has('hex-undying'))) {
    activeSynergies.push('“Totem Calamity” Dilemma: Survivors cleansing your initial hexes enable devastating Hex: Pentimento rekindles (up to 30% gen slowdown).');
  }

  if (perkSlugs.has('agitation') && perkSlugs.has('starstruck')) {
    activeSynergies.push('“Terror Zone Execution” Combo: Agitation’s +12m Terror Radius and +18% carry speed spreads Starstruck Exposed to the whole team.');
  }

  if (perkSlugs.has('scourge-hook-pain-resonance') && perkSlugs.has('deadlock')) {
    activeSynergies.push('“Tier-1 Gen Lock” Synergy: Pain Resonance detonates top progress, while Deadlock blocks adjacent high-progress gens.');
  }

  if (perkSlugs.has('bamboozle') && perkSlugs.has('superior-anatomy')) {
    activeSynergies.push('“Hyper-Vault Assassin” Combo: Bamboozle + Superior Anatomy grants near-instantaneous 55% window vault speeds.');
  }

  if (perkSlugs.has('thanatophobia') && perkSlugs.has('sloppy-butcher')) {
    activeSynergies.push('“Anti-Heal Bleedout” Synergy: Sloppy Butcher halts heal resets, locking survivors into Thanatophobia’s max slowdown penalty.');
  }

  // --- HEURISTIC WARNINGS ---
  if (totalCount >= 3 && counts.Info === 0) {
    warnings.push('Zero Tracking/Info: You have no aura reading or notification perks. You may waste critical early game finding elusive survivors.');
  }

  if (totalCount >= 3 && counts.Slowdown === 0) {
    warnings.push('Zero Gen Regression/Slowdown: In high MMR trials, generators can easily be completed in under 4 minutes without slowdown.');
  }

  if (counts.Slowdown >= 3) {
    warnings.push('High Regression Stacking: Heavy investment in slowdown (75%+). Beware of diminishing returns against coordinated loopers.');
  }

  if (
    (perkSlugs.has('hex-devour-hope') || perkSlugs.has('hex-blood-favour')) &&
    !perkSlugs.has('hex-undying') &&
    !perkSlugs.has('hex-haunted-ground')
  ) {
    warnings.push('Unprotected Hex: Your Hex totem has no insurance (Hex: Undying or Haunted Ground) and may be cleansed within the first 30 seconds.');
  }

  // Killer-specific checks
  if (killer) {
    if (killer.slug === 'the-nurse' && perkSlugs.has('bamboozle')) {
      warnings.push('Redundant Perk: The Nurse teleports through walls and windows; Bamboozle window blocking provides very little value.');
    }
    if (killer.slug === 'the-nurse' && perkSlugs.has('brutal-strength')) {
      warnings.push('Low Value on Nurse: The Nurse blinks across pallets and rarely kicks them during chases.');
    }
    if (killer.slug === 'the-huntress' && perkSlugs.has('surge-jolt')) {
      warnings.push('Power Anti-Synergy: Surge only triggers on Basic M1 Attacks, not on Hatchet downs.');
    }
    if (killer.slug === 'the-plague' && perkSlugs.has('sloppy-butcher')) {
      warnings.push('Power Anti-Synergy: Survivors remain Broken from Vile Purge and cannot heal with medkits, rendering Sloppy Butcher mostly redundant.');
    }
    if (killer.slug === 'the-legion' && perkSlugs.has('thanatophobia')) {
      activeSynergies.push('“Legion Specialty”: Legion easily keeps all 4 survivors injured with Feral Frenzy to maximize Thanatophobia’s 20% slowdown.');
    }
    if (killer.slug === 'the-mastermind' && (perkSlugs.has('starstruck') || perkSlugs.has('coulrophobia'))) {
      activeSynergies.push('“Colossal Terror Radius”: Wesker’s massive 40m base terror radius maximizes terror-radius dependent perks.');
    }
  }

  // --- RECOMMENDATIONS ---
  if (totalCount < 4) {
    recommendations.push(`Slot ${4 - totalCount} more perk${4 - totalCount > 1 ? 's' : ''} to complete your trial loadout.`);
  }

  if (counts.Slowdown === 0 && killer) {
    recommendations.push('Consider adding Scourge Hook: Pain Resonance or Corrupt Intervention for baseline match pacing.');
  }

  if (counts.Info === 0) {
    recommendations.push('Consider equipping Lethal Pursuer, Nowhere to Hide, or Discordance to secure immediate first chases.');
  }

  if (killer?.playstyleTags.includes('Chase') && counts.Chase === 0) {
    recommendations.push('Add Bamboozle, Enduring, or Save the Best for Last to turn loops into guaranteed downs.');
  }

  // Overall Score Calculation (0-100)
  let score = 40;
  if (totalCount === 4) score += 30;
  else score += totalCount * 7;

  // Bonus for balanced categories
  const activeCategoriesCount = Object.values(counts).filter((c) => c > 0).length;
  if (activeCategoriesCount >= 3) score += 15;
  if (activeCategoriesCount >= 4) score += 5;

  // Bonus for active combos
  score += activeSynergies.length * 8;

  // Penalty for major warnings
  score -= warnings.length * 5;
  score = Math.max(10, Math.min(100, score));

  // Style Verdict
  let styleVerdict = 'Balanced Vanguard';
  let verdictDescription = 'A versatile loadout ready to contest loops and control gens.';

  if (percentages.Slowdown >= 50) {
    styleVerdict = 'Entity’s Stranglehold (Heavy Slowdown)';
    verdictDescription = 'Maximum generator control and trial stall, suffocating survivor progression.';
  } else if (percentages.Info >= 50) {
    styleVerdict = 'Omniscient Stalker (Wallhack Intel)';
    verdictDescription = 'Unrivaled map awareness; survivors will find it virtually impossible to hide.';
  } else if (percentages.Chase >= 50) {
    styleVerdict = 'Relentless Juggernaut (Loop Breaker)';
    verdictDescription = 'Built for rapid downs at high-wall loops and god-pallets.';
  } else if (percentages.Endgame >= 50) {
    styleVerdict = 'Endgame Executioner (Clutch Collapse)';
    verdictDescription = 'Sacrifices early gen defense to spring a deadly trap once exit gates illuminate.';
  }

  return {
    percentages,
    totalCount,
    overallScore: score,
    styleVerdict,
    verdictDescription,
    warnings,
    recommendations,
    activeSynergies,
  };
}
