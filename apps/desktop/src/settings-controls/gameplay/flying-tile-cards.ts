/* @layer renderer-app @kind logic */
import { FLYING_TILE_DESIGNS } from '@rotp/features';
import type { FlyingTileDesignId } from '@rotp/features';
import type { FlyingTileCard } from '@app/compounds/FlyingTilesPicker';
import { FLYING_TILES_LEVELS, FLYING_TILES_LEVEL_NAMES, FLYING_TILE_NAMES } from './flying-tiles.constants';
import type { TextOf } from '../settings-controls.type';

const flyingTileCards = (text: TextOf): FlyingTileCard<FlyingTileDesignId>[] =>
  FLYING_TILE_DESIGNS.map(({ id, level, wide }) => ({
    value: id,
    label: text(FLYING_TILE_NAMES[id]),
    level: text(FLYING_TILES_LEVEL_NAMES[level]),
    marks: FLYING_TILES_LEVELS.indexOf(level) + 1,
    rows: wide,
  }));

export { flyingTileCards };
