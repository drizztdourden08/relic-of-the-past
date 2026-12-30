/* @layer shared-game @kind logic */
import { AREAS_OF_A_WORLD } from './entrance-draw.constants';
import type { EntranceDoor } from './entrances.type';

const doorsByMap = <D extends EntranceDoor>(doors: readonly D[]): readonly D[] =>
  [...doors].sort((one, other) => one.area % AREAS_OF_A_WORLD - other.area % AREAS_OF_A_WORLD);

export { doorsByMap };
