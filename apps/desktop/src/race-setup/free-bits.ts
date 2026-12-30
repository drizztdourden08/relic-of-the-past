/* @layer renderer-lib @kind logic */
import type { GameSettings } from '@rotp/features';
import type { FreeBits } from '@rotp/run-proof';
import { settingWords } from './setting-words';

const freeBits = (settings: GameSettings, variants: readonly GameSettings[]): FreeBits => {
  const bits = new Map<string, number>();
  const now = new Map(settingWords(settings));
  variants.flatMap(settingWords).forEach(([slot, word]) => { bits.set(slot, (bits.get(slot) ?? 0) | (word ^ (now.get(slot) ?? 0))); });
  return [...bits].filter(([, mask]) => mask !== 0);
};

export { freeBits };
