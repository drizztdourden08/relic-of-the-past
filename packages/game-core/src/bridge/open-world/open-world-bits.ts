/* @layer bridge-wasm @kind logic */
import { OPEN_WORLD_SWITCH } from './open-world.constants';
import type { OpenWorldSwitch } from './open-world.type';

const openWorldBits = (switches: readonly OpenWorldSwitch[]): number =>
  switches.reduce((bits, name) => bits | OPEN_WORLD_SWITCH[name], 0);

export { openWorldBits };
