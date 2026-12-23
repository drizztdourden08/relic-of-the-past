/* @layer bridge-wasm @kind logic */
import { SCREEN_MASK, SCREEN_ROW_SHIFT, SCREEN_SHIFT } from './hand-play.constants';
import type { WorldPoint } from './hand-play.type';

const overworldScreenOf = ({ x, y }: WorldPoint): number =>
  (((y >> SCREEN_SHIFT) & SCREEN_MASK) << SCREEN_ROW_SHIFT) | ((x >> SCREEN_SHIFT) & SCREEN_MASK);

export { overworldScreenOf };
