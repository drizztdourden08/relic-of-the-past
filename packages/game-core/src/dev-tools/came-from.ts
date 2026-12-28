/* @layer bridge-wasm @kind logic */
import { devMemory } from './dev-memory';
import type { DevCore } from './dev-tools.type';
import { overworldScreenOf } from './overworld-screen-of';
import { ROOM_EXIT_RAM, SPECIAL_EXIT_RAM } from './overworld-screens.constants';

const cameFrom = (core: DevCore, isSpecialArea: boolean): number => {
  const word = (address: number): number => devMemory.read(core, 'ram', address, 2);
  const { area, x, y } = isSpecialArea ? SPECIAL_EXIT_RAM : ROOM_EXIT_RAM;
  return overworldScreenOf({ x: word(x), y: word(y) }, word(area));
};

export { cameFrom };
