/* @layer shared-features @kind data */
import { FLYING_TILE_PATHS } from './flying-tile-paths.constants';
import { FLYING_TILE_SHAPES } from './flying-tile-shapes.constants';
import { FLYING_TILE_THINGS } from './flying-tile-things.constants';
import type { FlyingTilePattern } from './flying-tiles.type';

const FLYING_TILE_PATTERNS: readonly FlyingTilePattern[] = [
  ...FLYING_TILE_SHAPES,
  ...FLYING_TILE_THINGS,
  ...FLYING_TILE_PATHS,
];

export { FLYING_TILE_PATTERNS };
