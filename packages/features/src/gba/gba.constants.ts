/* @layer shared-features @kind constants */
import type { GbaGroup, GbaStore } from './gba.type';

const SWORD_TIERS = ['fighter', 'master', 'tempered', 'golden'] as const;

const GBA_GROUPS: readonly GbaGroup[] = ['quest', 'places', 'items', 'world', 'enemies', 'picture', 'menus', 'text', 'sound', 'saving'];

const GBA_STORES: readonly GbaStore[] = ['gbaRules', 'gbaLook', 'gbaSounds'];

const KEPT_BY_PRESETS: ReadonlySet<string> = new Set(['skipIntroOnKeypress']);

export { GBA_GROUPS, GBA_STORES, KEPT_BY_PRESETS, SWORD_TIERS };
