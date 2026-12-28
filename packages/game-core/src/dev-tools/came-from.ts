/* @layer bridge-wasm @kind logic */
import { devMemory } from './dev-memory';
import type { DevCore } from './dev-tools.type';
import { overworldScreenOf } from './overworld-screen-of';
import { EXIT_AREA_RAM, EXIT_X_RAM, EXIT_Y_RAM } from './overworld-screens.constants';

const cameFrom = (core: DevCore): number => {
  const at = { x: devMemory.read(core, 'ram', EXIT_X_RAM, 2), y: devMemory.read(core, 'ram', EXIT_Y_RAM, 2) };
  return overworldScreenOf(at, devMemory.read(core, 'ram', EXIT_AREA_RAM, 2));
};

export { cameFrom };
