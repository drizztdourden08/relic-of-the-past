/* @layer bridge-wasm @kind logic */
import { GLOOM, ROOM_TO_START, SLOTS, STORM } from './showers.constants';
import type { ShowerChance, ShowerSlots } from './showers.type';

const slotsOf = (chance: Exclude<ShowerChance, 'off'>, gapMs: number): ShowerSlots => {
  const { length, share } = SLOTS[chance], longest = GLOOM.before + STORM.least + STORM.more + ROOM_TO_START;
  return { length: gapMs > 0 ? Math.max(length, gapMs + longest) : length, share, gapMs };
};

export { slotsOf };
