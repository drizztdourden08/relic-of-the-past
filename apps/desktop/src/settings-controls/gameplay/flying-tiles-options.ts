/* @layer renderer-app @kind logic */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import { FLYING_TILE_PATTERNS, ORIGINAL_TILES, flyingTileCells } from '@rotp/features';
import type { FlyingTilesChoice } from '@rotp/features';
import type { FlyingTilesOption } from '@app/compounds/FlyingTilesPicker';
import { DRAWN_HINT, FAVORITES_PICTURE, FLYING_TILES_LEVELS, FLYING_TILES_NAMES, SURPRISE_PICTURE } from './flying-tiles.constants';
import type { TextOf } from '../settings-controls.type';

const flyingTilesOptions = (text: TextOf): FlyingTilesOption<FlyingTilesChoice>[] => {
  const option = (value: FlyingTilesChoice, rows: readonly string[], hint?: Message): FlyingTilesOption<FlyingTilesChoice> =>
    ({ value, label: text(FLYING_TILES_NAMES[value]), cells: flyingTileCells(rows), ...(hint === undefined ? {} : { hint: text(hint) }) });
  return [
    option('original', ORIGINAL_TILES),
    option('surprise', SURPRISE_PICTURE, DRAWN_HINT),
    option('favorites', FAVORITES_PICTURE, DRAWN_HINT),
    ...FLYING_TILE_PATTERNS.map(({ id, level, wide }) => option(id, wide, FLYING_TILES_LEVELS[level])),
  ];
};

export { flyingTilesOptions };
