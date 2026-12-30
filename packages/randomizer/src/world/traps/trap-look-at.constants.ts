/* @layer shared-game @kind constants */
import { TRAP_ITEMS } from '@rotp/game-data';

const LOOKS_PER_PLACE = 8;
const LOOK_MIX = 0x9e3779b1;
const LOOK_SHIFT = 29;
const TRAPS: readonly string[] = Object.values(TRAP_ITEMS);

export { LOOK_MIX, LOOK_SHIFT, LOOKS_PER_PLACE, TRAPS };
