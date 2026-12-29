/* @layer shared-features @kind constants */
import type { FlyingTilesSettings } from './flying-tiles.type';

const EMPTY_CELL = '.';

const ORDER_RADIX = 36;

const FLYING_TILES_DEFAULTS: FlyingTilesSettings = {
  flyingTiles: 'original',
  flyingTileFavorites: ['heart', 'triforce', 'cucco'],
};

const ORIGINAL_TILES: readonly string[] = [
  'a.68.c',
  '.2ik4.',
  'e.01.g',
  'h5lj3f',
  '..97..',
  'd....b',
];

export { EMPTY_CELL, FLYING_TILES_DEFAULTS, ORDER_RADIX, ORIGINAL_TILES };
