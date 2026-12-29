/* @layer renderer-hud @kind logic */
import { FRESH_MENU, openMenu } from '@rotp/hud';
import type { HudMenu, HudMenuData, HudMenuState } from '@rotp/hud';
import { liveSettingsNow } from '@app/game/live-settings';
import { menuMemory } from './menu-memory';

const openMenuState = (menu: HudMenu, data: HudMenuData): HudMenuState => {
  try {
    return openMenu(menu, data, { ...FRESH_MENU, ...menuMemory.get(menu), ...liveSettingsNow()?.hudMenuOrder });
  } catch {
    return FRESH_MENU;
  }
};

export { openMenuState };
