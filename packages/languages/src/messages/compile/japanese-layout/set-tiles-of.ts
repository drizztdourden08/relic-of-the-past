/* @layer shared-game @kind logic */
import type { ScreenPayload } from '@rotp/asset-extraction';
import { gridCellsOf } from './grid-cells-of';
import { BLANK_TILE, SCREEN_COLUMNS } from './japanese-layout.constants';
import type { SetCell, SetTiles } from './japanese-layout.type';
import { isBlank } from './is-blank';
import { stripesOf } from './stripes-of';
import { textRowsOf } from './text-rows-of';
import { CONTROL_TILE_ROW, FIRST_COLUMN } from './set-tiles-of.constants';

const setTilesOf = ({ menuTilemaps, selectFileStripes, nameGrid }: ScreenPayload): SetTiles => {
  const lines = stripesOf(selectFileStripes.nameStripes);
  const rowOf = textRowsOf(menuTilemaps[1] ?? new Uint8Array(0));
  const wide = (row: number): number[] => [...rowOf(row), ...rowOf(row, 1)];
  const [top, bottom] = [wide(CONTROL_TILE_ROW), wide(CONTROL_TILE_ROW + 1)];
  const cells = gridCellsOf(nameGrid);
  const columnOf = (kind: SetCell['kind']): number => (
    ((cells.filter((cell) => cell.kind === kind).sort((a, b) => a.column - b.column)[0]?.column ?? 0) * 2 + FIRST_COLUMN) % (SCREEN_COLUMNS * 2)
  );
  const wordAt = (kind: SetCell['kind']): number => top[columnOf(kind)] ?? BLANK_TILE;
  const near = columnOf('end');
  const first = top.findIndex((word, i) => i >= near && !isBlank(word));
  const start = first - Math.max(0, top.slice(0, first).reverse().findIndex(isBlank));
  const stop = top.findIndex((word, i) => i > start && isBlank(word));
  return {
    digits: [0, 2, 4].map((i) => ({ top: lines[i]?.words[0] ?? BLANK_TILE, bottom: lines[i + 1]?.words[0] ?? BLANK_TILE })),
    dot: lines[1]?.words[1] ?? BLANK_TILE,
    back: wordAt('back'),
    forward: wordAt('forward'),
    end: { top: top.slice(start, stop), bottom: bottom.slice(start, stop) },
  };
};

export { setTilesOf };
