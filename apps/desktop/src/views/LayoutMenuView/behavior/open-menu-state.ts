/* @layer renderer-hud @kind logic */
import { openMenu } from '@rotp/hud';
import type { HudMenu, HudMenuData, HudMenuState } from '@rotp/hud';
import { menuMemory } from './menu-memory';
import { EMPTY_STATE } from './open-menu-state.constants';

const openMenuState = (menu: HudMenu, data: HudMenuData): HudMenuState => {
  try {
    return openMenu(menu, data, menuMemory.get(menu));
  } catch {
    return EMPTY_STATE;
  }
};

export { openMenuState };
