/* @layer renderer-hud @kind logic */
import { openMenu } from '@rotp/hud';
import type { HudMenu, HudMenuData, HudMenuState } from '@rotp/hud';
import { menuMemory } from './menu-memory';

const EMPTY_STATE: HudMenuState = { open: true, path: [], focus: {}, visited: {}, picked: null, sorts: {} };

const openMenuState = (menu: HudMenu, data: HudMenuData): HudMenuState => {
  try {
    return openMenu(menu, data, menuMemory.get(menu));
  } catch {
    return EMPTY_STATE;
  }
};

export { openMenuState };
