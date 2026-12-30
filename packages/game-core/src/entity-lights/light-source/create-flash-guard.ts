/* @layer bridge-wasm @kind logic */
import type { LightKind } from '../../shadow-casting-types';
import { CALM_SHARE, CROWDED_SHARE, FLASH_GAP_MS, LARGE_FLASH } from './light-source.constants';

interface FlashGuard {
  limit: (kind: LightKind | undefined, key: string, time: number, isCalm: boolean) => number;
  forget: (key: string) => void;
}

const createFlashGuard = (): FlashGuard => {
  const limits = new Map<string, number>();
  let lastFlash = -Infinity;
  return {
    limit: (kind, key, time, isCalm) => {
      if (!kind || kind.strength * kind.reach < LARGE_FLASH) return 1;
      const known = limits.get(key);
      if (known !== undefined) return known;
      const isCrowded = time - lastFlash < FLASH_GAP_MS;
      if (!isCrowded) lastFlash = time;
      const share = Math.min(isCalm ? CALM_SHARE : 1, isCrowded ? CROWDED_SHARE : 1);
      limits.set(key, share);
      return share;
    },
    forget: (key) => { limits.delete(key); },
  };
};

export { createFlashGuard };
