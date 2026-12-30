/* @layer bridge-wasm @kind logic */
import type { CoreCast } from '../../shadow-casting/core-frame/core-frame.type';
import { isFloatingGift } from './is-floating-gift';
import { ABOVE_WATER_PX, FLAT_IDS, LEAST_PX, SMALL_WADING_PX, SPRITE, SWIMMING_PX, WADING_PX, WALKERS } from './water-life.constants';
import type { Depth } from './water-life.type';

const sunkOf = (cast: CoreCast, depth: Depth): number => {
  const { kind, id, top, bottom } = cast;
  if (depth === 'dry' || isFloatingGift(cast)) return 0;
  if (WALKERS.has(kind)) return depth === 'deep' ? Math.min(SWIMMING_PX, Math.max(LEAST_PX, bottom - top - ABOVE_WATER_PX)) : WADING_PX;
  return kind === SPRITE && !FLAT_IDS.has(id) && depth === 'shallow' ? SMALL_WADING_PX : 0;
};

export { sunkOf };
