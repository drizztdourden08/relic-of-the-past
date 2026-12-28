/* @layer renderer-hud @kind logic */
import { openMenu } from '@rotp/hud';
import type { HudMenu, HudMenuData, HudMenuState } from '@rotp/hud';
import { liveSettingsNow } from '@app/game/live-settings';
import { menuMemory } from './menu-memory';
import { EMPTY_STATE } from './open-menu-state.constants';

const openMenuState = (menu: HudMenu, data: HudMenuData): HudMenuState => {
  try {
    return openMenu(menu, data, { ...EMPTY_STATE, ...menuMemory.get(menu), ...liveSettingsNow()?.hudMenuOrder });
  } catch {
    return EMPTY_STATE;
  }
};

export { openMenuState };
