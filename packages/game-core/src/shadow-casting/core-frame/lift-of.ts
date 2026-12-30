/* @layer bridge-wasm @kind logic */
import { AIRBORNE_SPRITES, IN_THE_AIR, SOLID_THROWN, THROWN_CAST, WORLD_CAST } from './core-frame.constants';
import type { CoreCast } from './core-frame.type';

const liftOf = ({ kind, id, height }: CoreCast, isInWater: boolean): number => {
  const isFlying = (kind === WORLD_CAST && AIRBORNE_SPRITES.has(id)) || (kind === THROWN_CAST && !SOLID_THROWN.has(id));
  return isInWater || isFlying ? IN_THE_AIR : height;
};

export { liftOf };
