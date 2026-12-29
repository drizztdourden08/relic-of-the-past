/* @layer bridge-wasm @kind logic */
import { ORIGINAL_QUIRK_KEYS, ORIGINAL_QUIRKS_MASTER } from '@rotp/features';
import type { GameSettings } from '@rotp/features';
import { effectiveFeatureIds } from '../live-settings-gate';
import { ORIGINAL_QUIRK_BITS } from './original-quirk-bits.constants';

const buildOriginalQuirks = (s: GameSettings): number => {
  const effective = effectiveFeatureIds(s);
  const all = effective.has(ORIGINAL_QUIRKS_MASTER);
  return ORIGINAL_QUIRK_KEYS.reduce((bits, key) => (all || effective.has(key) ? bits | ORIGINAL_QUIRK_BITS[key] : bits), 0);
};

export { buildOriginalQuirks };
