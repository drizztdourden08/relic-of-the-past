/* @layer renderer-app @kind constants */
import type { ShadowPart } from '@rotp/game-core';

const TILE = 8;
const GROUND_SHARE = 0.55;
const LEVEL_EDGE = 0.5;
const SMALLEST_OPEN_TILES = 2;
const OPEN_PLACES_SHOWN = 24;
const HEX_NIBBLE = 4;

const NEW_PART: Omit<ShadowPart, 'id' | 'width' | 'height'> = {
  x: 0, y: 0, shape: 'block', outline: 'pixels', material: 'solid', front: 8, rise: 8, flatTop: 0, lift: 0,
};

const LAMP_COLOR = '#ffb060';
const NEW_LAMP = { height: 14, radius: 64, strength: 1, color: LAMP_COLOR } as const;

export { GROUND_SHARE, HEX_NIBBLE, LEVEL_EDGE, NEW_LAMP, NEW_PART, OPEN_PLACES_SHOWN, SMALLEST_OPEN_TILES, TILE };
