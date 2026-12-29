/* @layer bridge-wasm @kind logic */
import { statusSet } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import { LINK_READY } from './equip-link.constants';

const equipLink = (module: EmscriptenModule): void => {
  Object.entries(LINK_READY).forEach(([status, value]) => statusSet(module, status, value, true));
};

export { equipLink };
