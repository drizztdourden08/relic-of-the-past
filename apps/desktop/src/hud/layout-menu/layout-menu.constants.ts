/* @layer renderer-hud @kind constants */
import type { HudMenuData, Size } from '@rotp/hud';
import type { PlayableMenus } from './layout-menu.type';

const TRIAL_SIZE: Size = { w: 398, h: 224 };

const TRIAL_DATA: HudMenuData = { lists: {}, numbers: {}, texts: {} };

const NO_MENUS: PlayableMenus = { menu: null, quick: null };

export { NO_MENUS, TRIAL_DATA, TRIAL_SIZE };
