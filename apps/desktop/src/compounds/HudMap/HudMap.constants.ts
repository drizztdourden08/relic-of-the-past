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

export {
  CELL_PIXELS, EASE_MS, EDGE_CELLS, FLOOR_MARGIN, KEPT_PIECES, PAD_CELLS, ROOM_CELLS, SCREEN_CELLS, SIGN_BOX, SIGN_ROOM, TONE_OF_SIGN,
};
