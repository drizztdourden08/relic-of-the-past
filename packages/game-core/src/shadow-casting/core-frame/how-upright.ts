/* @layer bridge-wasm @kind logic */
import { FLAT_SPRITES, IN_WATER_SHARE, LYING_SHARE, LYING_SPRITES, SOLID_THROWN, STANDING_SHARE, THROWN_CAST, WORLD_CAST } from './core-frame.constants';
import type { CoreCast } from './core-frame.type';

const howUpright = ({ kind, id }: CoreCast, isInWater: boolean): number => {
  if (kind === THROWN_CAST && !SOLID_THROWN.has(id)) return 0;
  if (kind === WORLD_CAST && FLAT_SPRITES.has(id)) return 0;
  if (kind === WORLD_CAST && LYING_SPRITES.has(id)) return LYING_SHARE;
  return isInWater ? IN_WATER_SHARE : STANDING_SHARE;
};

export { howUpright };
