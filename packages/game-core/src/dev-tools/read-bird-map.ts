/* @layer bridge-wasm @kind logic */
import { devMemory } from './dev-memory';
import { devTeleport } from './dev-teleport';
import { readLandings } from './read-landings';
import { readNinthLanding } from './read-ninth-landing';
import type { BirdMap, DevCore } from './dev-tools.type';
import {
  BIRD_MAP_SUBMODULE, BIRD_PICK_RAM, BIRD_PICK_STATE, BIRD_WORLD_RAM, DARK_LANDING, DARK_WORLD_RAM, LANDINGS_OF_A_WORLD, MAP_STATE_RAM,
  MENU_MODULE,
} from './dev-tools.constants';

const isDark = (core: DevCore): boolean => (readLandings(core) === null
  ? devMemory.read(core, 'ram', DARK_WORLD_RAM) !== 0
  : (devMemory.read(core, 'ram', BIRD_WORLD_RAM) & DARK_LANDING) !== 0);

const pickedNumber = (core: DevCore): number =>
  (devMemory.read(core, 'ram', BIRD_PICK_RAM) % (LANDINGS_OF_A_WORLD + (readNinthLanding(core) ? 1 : 0))) + 1;

const readBirdMap = (core: DevCore): BirdMap | null => {
  const { module, submodule } = devTeleport.playState(core);
  if (module !== MENU_MODULE || submodule !== BIRD_MAP_SUBMODULE) return null;
  return {
    selected: pickedNumber(core),
    world: isDark(core) ? 'dark' : 'light',
    selecting: devMemory.read(core, 'ram', MAP_STATE_RAM) === BIRD_PICK_STATE,
  };
};

export { readBirdMap };
