/* @layer shared-hud @kind constants */
import type { HudListName } from '../types/hud-interact';

const NOTICES_MISSING = 'notices-missing';
const MENU_MISSING = 'menu-missing';
const CLOSE_HINT_MISSING = 'close-hint-missing';

const REACHED_LISTS = {
  items: 'items-not-reached',
  bottles: 'bottles-not-reached',
  medallions: 'medallions-not-reached',
} as const satisfies Partial<Record<HudListName, string>>;

export { CLOSE_HINT_MISSING, MENU_MISSING, NOTICES_MISSING, REACHED_LISTS };
