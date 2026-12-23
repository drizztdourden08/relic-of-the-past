/* @layer renderer-hud @kind logic */
import { layoutMenu, layoutQuick, openMenu, openQuick, withPalette } from '@rotp/hud';
import type { HudLayout, HudMenu, HudQuickMenu } from '@rotp/hud';
import { log } from '@app/log-bus';
import { TRIAL_DATA, TRIAL_SIZE } from './layout-menu.constants';
import type { PlayableMenus } from './layout-menu.type';

const known = new WeakMap<HudLayout, PlayableMenus>();

const tryMenu = (menu: HudMenu): void => {
  layoutMenu(menu, openMenu(menu, TRIAL_DATA), { data: TRIAL_DATA, size: TRIAL_SIZE });
};

const tryQuick = (quick: HudQuickMenu): void => {
  layoutQuick(quick, openQuick({ quick, data: TRIAL_DATA }), { data: TRIAL_DATA, size: TRIAL_SIZE });
};

const playable = <T>(part: T | undefined, attempt: (part: T) => void, name: string): T | null => {
  if (!part) return null;
  try {
    attempt(part);
    return part;
  } catch (e: unknown) {
    log.error(`[hud] ${name} cannot be drawn: ${e instanceof Error ? e.message : String(e)}`);
    return null;
  }
};

const playableMenus = (layout: HudLayout): PlayableMenus => {
  const ready = known.get(layout);
  if (ready) return ready;
  const { menu, quick } = withPalette(layout);
  const menus: PlayableMenus = {
    menu: playable(menu, tryMenu, `the menu of layout ${layout.id}`),
    quick: playable(quick, tryQuick, `the quick menu of layout ${layout.id}`),
  };
  known.set(layout, menus);
  return menus;
};

export { playableMenus };
