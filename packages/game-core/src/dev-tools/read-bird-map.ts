/* @layer bridge-wasm @kind logic */
import { devMemory } from './dev-memory';
import { devTeleport } from './dev-teleport';
import type { BirdMap, DevCore } from './dev-tools.type';
import { BIRD_MAP_SUBMODULE, BIRD_PICK_RAM, BIRD_PICK_STATE, MAP_STATE_RAM, MENU_MODULE } from './dev-tools.constants';

const readBirdMap = (core: DevCore): BirdMap | null => {
  const { module, submodule } = devTeleport.playState(core);
  if (module !== MENU_MODULE || submodule !== BIRD_MAP_SUBMODULE) return null;
  return {
    selected: (devMemory.read(core, 'ram', BIRD_PICK_RAM) % 8) + 1,
    selecting: devMemory.read(core, 'ram', MAP_STATE_RAM) === BIRD_PICK_STATE,
  };
};

export { readBirdMap };
