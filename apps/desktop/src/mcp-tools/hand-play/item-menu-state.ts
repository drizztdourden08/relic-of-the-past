/* @layer renderer-app @kind logic */
import { devMemory } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import {
  INPUT_STEPS, ITEM_MENU_SUBMODULE, MENU_MODULE, MENU_STEP_RAM, MODULE_RAM, SUBMODULE_RAM,
} from './item-menu.constants';

const ram = (core: DevCore, address: number): number => devMemory.read(core, 'ram', address);

const isUp = (core: DevCore): boolean =>
  ram(core, MODULE_RAM) === MENU_MODULE && ram(core, SUBMODULE_RAM) === ITEM_MENU_SUBMODULE;

const itemMenuState = {
  isUp,
  takesInput: (core: DevCore): boolean => isUp(core) && INPUT_STEPS.includes(ram(core, MENU_STEP_RAM)),
};

export { itemMenuState };
