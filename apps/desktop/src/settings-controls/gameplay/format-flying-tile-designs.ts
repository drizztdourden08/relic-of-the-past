/* @layer renderer-app @kind logic */
import { textOf } from '@app/shell/text-bridge';
import type { FlyingTileDesignId } from '@rotp/features';
import { FLYING_TILE_NAMES } from './flying-tiles.constants';

const isDesign = (value: unknown): value is FlyingTileDesignId => typeof value === 'string' && value in FLYING_TILE_NAMES;

const formatFlyingTileDesigns = (value: unknown): string =>
  (Array.isArray(value) ? value : [value]).filter(isDesign).map((design) => textOf(FLYING_TILE_NAMES[design])).join(', ');

export { formatFlyingTileDesigns };
