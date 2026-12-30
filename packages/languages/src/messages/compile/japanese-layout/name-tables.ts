/* @layer shared-game @kind logic */
import type { JapaneseLayoutSource, ScreenPayload } from '@rotp/asset-extraction';
import { gridCellsOf } from './grid-cells-of';
import { gridLetters } from './grid-letters';
import { BOTTOM_HALF, SCREEN_COLUMNS, SECOND_SCREEN, TEXT_MAP, TEXT_PALETTE } from './japanese-layout.constants';
import type { Label, SetTiles, Stripe } from './japanese-layout.type';
import { labelAt } from './label-at';
import { labelStripes } from './label-stripes';
import {
  FIRST_TILE_COLUMN, FIRST_TILE_ROW, GRID_COLUMNS, IN_FRONT, JA_CELLS, JA_CONTROL_COLUMNS, JA_CONTROL_ROW, JA_ROWS, TITLE_MIDDLE, TITLE_ROOM, TITLE_ROW,
} from './name-grid.constants';
import { stripesOf } from './stripes-of';

const TITLE_KANJI: ReadonlySet<number> = new Set([0x1043, 0x1063]);
const SOURCE_TITLE_ROW = 5;

const cellLabel = ({ top, bottom }: Label, row: number, column: number): Stripe[] => {
  const x = FIRST_TILE_COLUMN + column * 2;
  const screen = x >= SCREEN_COLUMNS ? SECOND_SCREEN : 0;
  const place = { row: FIRST_TILE_ROW + row * 2, column: x % SCREEN_COLUMNS, palette: TEXT_PALETTE };
  return labelStripes({ top, bottom }, place).map((stripe) => ({ ...stripe, address: stripe.address + screen }));
};

const single = (tile: number): Label => ({ top: [tile], bottom: [tile + BOTTOM_HALF] });

const nameTables = ({ maps }: JapaneseLayoutSource, screens: ScreenPayload, tiles: SetTiles): { map: Stripe[]; grid: Uint8Array } => {
  const letters = gridLetters(gridCellsOf(screens.nameGrid));
  const grid = new Uint8Array(JA_ROWS * GRID_COLUMNS).fill(JA_CELLS.none);
  letters.forEach(({ tile, row, column }) => { grid[row * GRID_COLUMNS + column] = tile; });
  JA_CONTROL_COLUMNS.forEach((column) => {
    grid.set([JA_CELLS.back, JA_CELLS.forward, JA_CELLS.end, JA_CELLS.end], JA_CONTROL_ROW * GRID_COLUMNS + column);
  });
  const title = labelAt(screens.menuTilemaps[1] ?? new Uint8Array(0), SOURCE_TITLE_ROW);
  const wide = Math.min(title.top.length, TITLE_ROOM);
  return {
    grid,
    map: [
      ...stripesOf(maps.name).filter(({ address }) => address < TEXT_MAP && !TITLE_KANJI.has(address)),
      ...labelStripes(
        { top: title.top.slice(0, wide), bottom: title.bottom.slice(0, wide) },
        { row: TITLE_ROW, column: 1 + TITLE_MIDDLE - Math.floor(wide / 2), palette: TEXT_PALETTE | IN_FRONT },
      ),
      ...letters.flatMap(({ tile, row, column }) => cellLabel(single(tile), row, column)),
      ...JA_CONTROL_COLUMNS.flatMap((column) => [
        ...cellLabel(single(tiles.back), JA_CONTROL_ROW, column),
        ...cellLabel(single(tiles.forward), JA_CONTROL_ROW, column + 1),
        ...cellLabel(tiles.end, JA_CONTROL_ROW, column + 2),
      ]),
    ],
  };
};

export { nameTables };
