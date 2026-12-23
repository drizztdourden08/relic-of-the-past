/* @layer bridge-wasm @kind logic */
import { SCREEN_MASK, SCREEN_ROW_SHIFT, SCREEN_SHIFT, WORLD_BITS } from './hand-play.constants';
import type { WorldPoint } from './hand-play.type';

const overworldScreenOf = ({ x, y }: WorldPoint, area = 0): number =>
  (area & WORLD_BITS) | (((y >> SCREEN_SHIFT) & SCREEN_MASK) << SCREEN_ROW_SHIFT) | ((x >> SCREEN_SHIFT) & SCREEN_MASK);

export { overworldScreenOf };
