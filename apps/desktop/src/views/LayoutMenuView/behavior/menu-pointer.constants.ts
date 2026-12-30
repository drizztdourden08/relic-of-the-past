/* @layer renderer-hud @kind constants */
import type { ModernSlot } from '@rotp/game-data';
import type { HudAction } from '@rotp/hud';
import type { PointerSearch, TouchTargetSet } from './menu-pointer.type';

const DRAG_START_PX = 10;
const SPOT_REACH_PX = 12;
const MOUSE_REACH_PX = 1;

const ACTS_AT_ONCE: ReadonlySet<HudAction['do']> = new Set([
  'choose', 'close', 'close-panel', 'options', 'page', 'save', 'save-quit', 'swap-picture',
]);
const ACTS_WHEN_HELD: ReadonlySet<HudAction['do']> = new Set(['assign', 'place']);
const PICKS_UP: ReadonlySet<HudAction['do']> = new Set(['carry', 'pick']);

const GRAB: PointerSearch = { kinds: ['node'], reach: 10, onButtons: false };
const TAP: PointerSearch = { kinds: ['node', 'press', 'page'], reach: 16, onButtons: false };
const TAP_HOLDING: PointerSearch = { kinds: ['node', 'press', 'slot'], reach: 16, onButtons: true };
const DROP: PointerSearch = { kinds: ['node', 'slot'], reach: 20, onButtons: true };

const NO_SLOTS: readonly ModernSlot[] = [];
const NO_TARGETS: TouchTargetSet = { spots: [], nodes: [] };

export {
  ACTS_AT_ONCE, ACTS_WHEN_HELD, DRAG_START_PX, DROP, GRAB, MOUSE_REACH_PX, NO_SLOTS, NO_TARGETS, PICKS_UP, SPOT_REACH_PX,
  TAP, TAP_HOLDING,
};
