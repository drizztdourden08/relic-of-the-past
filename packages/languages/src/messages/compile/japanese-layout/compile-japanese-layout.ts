/* @layer shared-game @kind logic */
import { NAME_GRID_ID, menuTilemapId, selectFileTableId } from '@rotp/asset-extraction';
import type { JapaneseLayoutSource, ScreenPayload, ScreenTable } from '@rotp/asset-extraction';
import { copyTables } from './copy-tables';
import { eraseTables } from './erase-tables';
import { FIRST_COLUMN, HEADER_ROW, TEXT_PALETTE } from './japanese-layout.constants';
import { labelAt } from './label-at';
import { labelStripes } from './label-stripes';
import { nameTables } from './name-tables';
import { setTilesOf } from './set-tiles-of';
import { stripeBytes } from './stripe-bytes';
import { stripesOf } from './stripes-of';
import { titleStripes } from './title-stripes';
import { withSetTiles } from './with-set-tiles';

const COPY_ROW = 21;
const ERASE_ROW = 25;
const SOURCE = { title: 3, copy: 22, erase: 24 } as const;

const compileJapaneseLayout = (source: JapaneseLayoutSource, screens: ScreenPayload | undefined): ScreenTable[] => {
  if (!screens || screens.nameGrid.length === 0) return [];
  const tiles = setTilesOf(screens);
  const select = screens.menuTilemaps[2] ?? new Uint8Array(0);
  const name = nameTables(source, screens, tiles);
  const { map: copyMap, ...copy } = copyTables(source, screens, tiles);
  const { map: eraseMap, ...erase } = eraseTables(source, screens, tiles);
  const selectMap = [
    ...titleStripes(labelAt(select, SOURCE.title), tiles, HEADER_ROW),
    ...labelStripes(labelAt(select, SOURCE.copy), { row: COPY_ROW, column: FIRST_COLUMN, palette: TEXT_PALETTE }),
    ...labelStripes(labelAt(select, SOURCE.erase), { row: ERASE_ROW, column: FIRST_COLUMN, palette: TEXT_PALETTE }),
  ];
  return [
    ...[name.map, selectMap, copyMap, eraseMap].map((map, i) => ({ id: menuTilemapId(i + 1), bytes: stripeBytes(map) })),
    { id: selectFileTableId('nameStripes'), bytes: stripeBytes(withSetTiles(stripesOf(source.stripes.nameStripes), tiles)) },
    ...Object.entries({ ...copy, ...erase }).map(([table, stripes]) => ({
      id: selectFileTableId(table as keyof typeof copy | keyof typeof erase), bytes: stripeBytes(stripes),
    })),
    { id: NAME_GRID_ID, bytes: name.grid },
  ];
};

export { compileJapaneseLayout };
