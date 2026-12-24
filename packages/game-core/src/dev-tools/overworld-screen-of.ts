/* @layer bridge-wasm @kind logic */
import type { Point } from './dev-tools.type';
import { SCREEN_MASK, SCREEN_ROW_SHIFT, SCREEN_SHIFT, WORLD_BITS } from './overworld-screens.constants';

const overworldScreenOf = ({ x, y }: Point, area = 0): number =>
  (area & WORLD_BITS) | (((y >> SCREEN_SHIFT) & SCREEN_MASK) << SCREEN_ROW_SHIFT) | ((x >> SCREEN_SHIFT) & SCREEN_MASK);

export { overworldScreenOf };
