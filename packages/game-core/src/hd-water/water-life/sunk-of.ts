/* @layer bridge-wasm @kind logic */
import type { CoreCast } from '../../shadow-casting/core-frame/core-frame.type';
import { FLAT_IDS, SMALL_WADING_PX, SPRITE, SWIMMING_PX, WADING_PX, WALKERS } from './water-life.constants';
import type { Depth } from './water-life.type';

const sunkOf = ({ kind, id }: CoreCast, depth: Depth): number => {
  if (depth === 'dry') return 0;
  if (WALKERS.has(kind)) return depth === 'deep' ? SWIMMING_PX : WADING_PX;
  return kind === SPRITE && !FLAT_IDS.has(id) && depth === 'shallow' ? SMALL_WADING_PX : 0;
};

export { sunkOf };
