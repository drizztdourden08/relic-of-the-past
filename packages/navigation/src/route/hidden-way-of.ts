/* @layer bridge-wasm @kind logic */
import { doorNeed } from './door-need';
import { DOOR_OPENERS, NEED_OPENERS } from './hidden-way.constants';
import type { HiddenWay } from './leg-marks.type';

const hiddenWayOf = (need: string): HiddenWay => {
  const door = doorNeed(need);
  return (door ? DOOR_OPENERS[door.kind] : NEED_OPENERS[need]) ?? 'some';
};

export { hiddenWayOf };
