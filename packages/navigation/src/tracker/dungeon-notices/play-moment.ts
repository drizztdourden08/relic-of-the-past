/* @layer bridge-wasm @kind logic */
import { DUNGEON_MODULE, FIRST_PLAY_MODULE, OVERWORLD_MODULES, RAM } from './dungeon-notices.constants';
import type { PlayMoment } from './dungeon-notices.type';

const playMoment = (ramAt: (address: number) => number): PlayMoment => {
  const module = ramAt(RAM.module);
  if (module < FIRST_PLAY_MODULE) return 'loading';
  const inPlay = module === DUNGEON_MODULE || OVERWORLD_MODULES.has(module);
  return inPlay && ramAt(RAM.submodule) === 0 ? 'settled' : 'changing';
};

export { playMoment };
