/* @layer bridge-wasm @kind constants */
import type { SceneWindows } from './windows.type';

const WINDOW_LIMIT = 32;
const GLOW_STEP = 8;
const LAST_WINDOW = WINDOW_LIMIT - 1;
const PANE_LIMIT = 32;
const WARM = '#ffb257';
const WARM_GROUND = '#ffa04a';
const WHOLE_STRENGTH = 1;
const ALCOVE = 'w-out-09';
const ROUND_ONES: ReadonlySet<string> = new Set(['w-out-03', 'w-out-12']);
const NOON = 12;
const DAY = 24;
const SWITCH_HOURS = 0.07;
const HOUSE = { on: 18.1, onSpread: 1.7, late: 22.4, lateSpread: 1.5, lateShare: 0.18, off: 5, offSpread: 1.3 } as const;
const STEADY = { on: 18.4, off: 5.2, change: 1 } as const;
const NO_WINDOWS: SceneWindows = { lights: [], panes: [] };
const NIBBLE = 4;
const HEX = 16;
const CHANNEL_MASK = 31;
const COLOR_SHIFTS = [0, 5, 10] as const;
const HASH = { start: 0x811c9dc5, prime: 0x01000193, range: 0x100000000 } as const;

export {
  ALCOVE, CHANNEL_MASK, COLOR_SHIFTS, DAY, GLOW_STEP, HASH, HEX, HOUSE, LAST_WINDOW, NIBBLE, NOON, NO_WINDOWS, PANE_LIMIT, ROUND_ONES, STEADY, SWITCH_HOURS, WARM, WARM_GROUND, WHOLE_STRENGTH,
  WINDOW_LIMIT,
};
