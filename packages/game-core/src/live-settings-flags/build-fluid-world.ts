/* @layer bridge-wasm @kind logic */
import { FLUID_WORLD_MASTER, FLUID_WORLD_PARTS } from '@rotp/features';
import type { GameSettings } from '@rotp/features';
import { effectiveFeatureIds } from '../live-settings-gate';
import { FLUID_WORLD_BITS } from './fluid-world-bits.constants';

const buildFluidWorld = (s: GameSettings): number => {
  const effective = effectiveFeatureIds(s);
  if (s.inRace || !effective.has(FLUID_WORLD_MASTER)) return 0;
  return FLUID_WORLD_PARTS.reduce((bits, key) => (effective.has(key) ? bits | FLUID_WORLD_BITS[key] : bits), 0);
};

export { buildFluidWorld };
