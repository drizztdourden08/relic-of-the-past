/* @layer renderer-app @kind logic */
import { textOf } from '@app/shell/text-bridge';
import type { FlyingTileDesignId, FlyingTilesMode } from '@rotp/features';
import { FLYING_TILES_MODE_NAMES, FLYING_TILE_NAMES } from './flying-tiles.constants';

const isMode = (value: unknown): value is FlyingTilesMode => typeof value === 'string' && value in FLYING_TILES_MODE_NAMES;

const isDesign = (value: unknown): value is FlyingTileDesignId => typeof value === 'string' && value in FLYING_TILE_NAMES;

const formatFlyingTilesMode = (value: unknown): string => textOf(FLYING_TILES_MODE_NAMES[isMode(value) ? value : 'vanilla']);

const formatFlyingTileDesigns = (value: unknown): string =>
  (Array.isArray(value) ? value : [value]).filter(isDesign).map((design) => textOf(FLYING_TILE_NAMES[design])).join(', ');

export { formatFlyingTileDesigns, formatFlyingTilesMode };
