/* @layer bridge-wasm @kind constants */
import type { EntityLight } from '../../entity-light-types';
import type { Burning } from './light-source.type';

const CAST_KINDS: Partial<Record<number, EntityLight['cast']>> = { 0: 'sprite', 5: 'ancilla' };
const GARNISH_SLOTS = 30;
const GARNISH = { type: 0x1f800, yLow: 0x1f81e, xLow: 0x1f83c, yHigh: 0x1f85a, xHigh: 0x1f878 } as const;
const RISE_MS = 90;
const FALL_MS = 260;
const TURN_MS = 110;
const WHOLE_TURN = Math.PI * 2;
const WIDEST_HAND_PX = 7;
const GUARD_LAMP = 'guard-lamp';
const POE_LANTERN = 'poe-lantern';
const FIRES: ReadonlySet<string> = new Set(['blast', 'great-explosion', 'campfire', 'witch-cauldron']);
const NOT_YET: Pick<Burning, 'way' | 'share'> & { lastSeen: number | null } = { way: null, share: 0, lastSeen: null };
const HOLD_MS = 120;
const NOBODY = 0;
const FIGURE_NEAR_PX = 40;
const FIGURE_FORGET_MS = 1500;
const LONGEST_STEP_MS = 50;
const FAINTEST = 0.004;
const SHOWN_LEVEL = 56;
const SHOWN_DOTS = 3;
const SPRITE_LAYER = 6;
const MOST_GLOWS = 16;
const LARGE_FLASH = 60;
const FLASH_GAP_MS = 360;
const CALM_SHARE = 0.45;
const CROWDED_SHARE = 0.4;

export {
  CALM_SHARE, CAST_KINDS, CROWDED_SHARE, FAINTEST, FALL_MS, FIGURE_FORGET_MS, FIGURE_NEAR_PX, FIRES, FLASH_GAP_MS, GARNISH, GARNISH_SLOTS, GUARD_LAMP, HOLD_MS, LARGE_FLASH, LONGEST_STEP_MS, MOST_GLOWS, NOBODY, NOT_YET, POE_LANTERN, RISE_MS, SHOWN_DOTS, SHOWN_LEVEL, SPRITE_LAYER, TURN_MS, WHOLE_TURN, WIDEST_HAND_PX,
};
