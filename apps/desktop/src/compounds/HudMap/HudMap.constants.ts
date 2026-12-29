/* @layer renderer-hud @kind constants */
import type { MapTone } from './HudMap.type';

const SCREEN_CELLS = 64;

const CELL_PIXELS = 6;

const EDGE_CELLS = 0.5;

const PAD_CELLS = 1;

const KEPT_PIECES = 160;

const SIGN_BOX = 40;

const SIGN_ROOM = 44;

const FLOOR_MARGIN = 0.97;

const ROOM_CELLS = 68;

const EASE_MS = 90;

const TONE_OF_SIGN: Readonly<Record<string, MapTone | undefined>> = {
  u: 'high', b: 'mid', w: 'mid', '*': 'mid', p: 'mid', l: 'low', '~': 'low', '=': 'step', '>': 'step', t: 'step',
  s: 'unseen',
};

const GRID_LINE = 1.4;

const CHEST_GLOW = 9;

const SLATS = 5;

const STEPS = 4;

const DOOR_CELLS = 1.15;

const DOOR_OF_SIGN = 0.15;

const DOOR_SIZES = {
  open: [3.4, 0.9], 'small-key': [3.6, 1.6], 'big-key': [5, 2], shutter: [3.8, 1.5], broken: [4, 2.2], stairs: [3.4, 3.4],
} as const;

export {
  CHEST_GLOW, DOOR_CELLS, DOOR_OF_SIGN, DOOR_SIZES, GRID_LINE, SLATS, STEPS,
  CELL_PIXELS, EASE_MS, EDGE_CELLS, FLOOR_MARGIN, KEPT_PIECES, PAD_CELLS, ROOM_CELLS, SCREEN_CELLS, SIGN_BOX, SIGN_ROOM, TONE_OF_SIGN,
};
