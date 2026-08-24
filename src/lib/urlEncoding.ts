import { BuildLoadout } from '@/types/dbd';

export function encodeBuildToQuery(loadout: BuildLoadout): string {
  const payload = {
    k: loadout.killerId || '',
    p: loadout.perkIds.map((id) => id || ''),
    a: loadout.addonIds.map((id) => id || ''),
  };

  try {
    const jsonStr = JSON.stringify(payload);
    if (typeof window !== 'undefined') {
      return btoa(encodeURIComponent(jsonStr));
    }
    return Buffer.from(encodeURIComponent(jsonStr)).toString('base64');
  } catch (err) {
    console.error('Failed to encode build:', err);
    return '';
  }
}

export function decodeBuildFromQuery(encoded: string): BuildLoadout | null {
  try {
    let jsonStr: string;
    if (typeof window !== 'undefined') {
      jsonStr = decodeURIComponent(atob(encoded));
    } else {
      jsonStr = decodeURIComponent(Buffer.from(encoded, 'base64').toString('utf-8'));
    }

    const parsed = JSON.parse(jsonStr);
    return {
      killerId: parsed.k || null,
      perkIds: Array.isArray(parsed.p) ? parsed.p.map((id: string) => id || null).slice(0, 4) : [null, null, null, null],
      addonIds: Array.isArray(parsed.a) ? parsed.a.map((id: string) => id || null).slice(0, 2) : [null, null],
    };
  } catch (err) {
    console.error('Failed to decode build parameter:', err);
    return null;
  }
}
