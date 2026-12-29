/* @layer renderer-hud @kind constants */
import type { DoorSize, MapMarkKind, MapTone } from './HudMap.type';

const SCREEN_CELLS = 64;

const CELL_PIXELS = 6;

const EDGE_CELLS = 0.5;

const PAD_CELLS = 1;

const KEPT_PIECES = 160;

const SIGN_BOX = 40;

const SIGN_ROOM = 44;

const FLOOR_MARGIN = 0.95;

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

const DOOR_OF_SIGN = 0.19;

const DOOR_LINE = 0.35;

const DOOR_POST = 0.8;

const SILL_STRENGTH = 0.4;

const EMPTY_STRENGTH = 0.75;

const HERO_SIZE = 1.35;

const DOOR_SIZES = {
  open: [4, 2], 'small-key': [3.8, 2.2], 'big-key': [5.6, 3.2], shutter: [3.8, 2], broken: [4, 2.4], stairs: [3.4, 3.4],
} as const;

const NEAR_SHARE = 0.002;

const PIECE_SIDE = (SCREEN_CELLS + 2 * PAD_CELLS) * CELL_PIXELS;

const CLOSED_SIGNS: ReadonlySet<MapMarkKind> = new Set(['chest', 'big-chest']);

const EMPTY_SIGNS: ReadonlySet<MapMarkKind> = new Set(['chest-open', 'big-chest-open']);

const RAGGED: readonly DoorSize[] = [
  [-1, -0.6], [-0.55, -1], [-0.1, -0.5], [0.4, -1], [1, -0.4], [0.7, 0.1], [1, 0.8], [0.35, 0.5], [-0.1, 1], [-0.6, 0.45], [-1, 0.9],
  [-0.75, 0.1],
];

export {
  CELL_PIXELS, CHEST_GLOW, CLOSED_SIGNS, DOOR_CELLS, DOOR_LINE, DOOR_OF_SIGN, DOOR_POST, DOOR_SIZES, EASE_MS, EDGE_CELLS,
  EMPTY_SIGNS, EMPTY_STRENGTH, FLOOR_MARGIN, GRID_LINE, HERO_SIZE, KEPT_PIECES, NEAR_SHARE, PAD_CELLS, PIECE_SIDE, RAGGED,
  ROOM_CELLS, SCREEN_CELLS, SIGN_BOX, SIGN_ROOM, SILL_STRENGTH, SLATS, STEPS, TONE_OF_SIGN,
};
